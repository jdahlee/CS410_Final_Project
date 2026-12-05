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

    search_algorithms = ["bm25", "rm3", "qld"]
    search_algorithm = request.args.get("searchAlg", "bm25")
    if search_algorithm not in search_algorithms:
        return jsonify({"error": "invalid search algorithm parameter"}), 400

    if search_algorithm == "bm25": 
        k1_arg = request.args.get("bm25K1", 0.9, type=float)
        b_arg = request.args.get("bm25B", 0.4, type=float)
        searcher.set_bm25(k1=k1_arg, b=b_arg)
        print(f"Algorithm: bm25 k1: {k1_arg} b: {b_arg}")
    elif search_algorithm == "rm3": 
        fb_terms_arg = request.args.get("rm3ExpansionTerms", 10, type=int)
        original_query_weight_arg = request.args.get("rm3OgQWeight", 0.5, type=float)
        searcher.set_rm3(fb_terms=fb_terms_arg, original_query_weight=original_query_weight_arg)
        print(f"Algorithm: rm3 fb_terms: {fb_terms_arg} original_query_weight: {original_query_weight_arg}")
    elif search_algorithm == "qld": 
        mu_arg = request.args.get("qldMu", 1000, type=float)
        searcher.set_qld(mu=mu_arg)
        print(f"Algorithm: qld mu: {mu_arg}")
    
    try:
        hits = searcher.search(query, k=top_k)
        
        results = []
        for hit in hits:
            song_object = {}
            song_object["match_score"] = round(float(hit.score),2)

            song_data = json.loads(searcher.doc(hit.docid).raw())
            for col in doc_ouptut_columns: 
                song_object[col] = song_data[col]
            
            song_object["artist_names"] = song_object.get("artist_names", "").replace("|", ", ")

            results.append(song_object)
        return jsonify({"results": results})
    
    except Exception as e:
        print(f"get_query_results error: {e}")
        return jsonify({"error": "error with finding search results"}), 500