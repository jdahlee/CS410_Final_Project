import json

from flask import Flask, jsonify, request
from flask_cors import CORS

from pyserini.search.lucene import LuceneSearcher
from data.process_song_data import doc_ouptut_columns

app = Flask(__name__)
CORS(app)

INDEX_DIR = "data/indexes"
searcher = LuceneSearcher(INDEX_DIR)

@app.route("/health", methods=["GET"])
def get_health():
    return jsonify({"status": "ok"})

@app.route("/songs", methods=["GET"])
def get_query_results():
    query = request.args.get("query")
    if query == None:
        return jsonify({"error": "query param is required"}), 400
    top_k = int(request.args.get("topK", 5))

    try:
        hits = searcher.search(query, k=top_k)
        
        results = []
        for hit in hits:
            song_object = {}
            song_object["match_score"] = hit.score

            song_data = json.loads(searcher.doc(hit.docid).raw())
            for col in doc_ouptut_columns: 
                song_object[col] = song_data[col]

            results.append(song_object)
        return jsonify({"results": results})
    
    except Exception as e:
        print(f"get_query_results error: {e}")
        return jsonify({"error": "error with finding search results"}), 500