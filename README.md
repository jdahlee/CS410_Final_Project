# CS410_Final_Project

CS 410 Final Project - Song Title Finder

# Implementation:

This project is a tool for finding songs based on their lyrics. We found a dataset with the top 10,000 Spotify songs (with meta data) as of July 2025 found at https://www.kaggle.com/datasets/serkantysz/annas-archive-top-10k-spotify-songs-metadata-2025/data. The rationale for choosing this dataset was that users are most likely to be searching for popular and recent songs since those will be the most widely known which is the exact type of song that this dataset focuses on. In addition, it contains other useful metadata such as artist, album, and release date for the songs.

The tool is a web app with the frontend built in Javascript with React and the backend built in Python with Flask. After downloading the dataset as a csv, we created a Python script to preprocess it (select relevant information, basic data cleaning, split songs into individual json documents). We then used Pyserini's lucene indexer to build an index for these documents. On start up of our Flask backend, we initialize a LuceneSearcher with this built index. We expose a search endpoint for the frontend with query parameters for the user's query and other advanced searching parameters such as algorithm (BM25, RM 3 pseudo-relevance feedback, query likelihood with Dirichlet smoothing) and how many songs to return. Upon a request from the frontend, we set the appropriate searching algoirhtm on the LuceneSearcher obect and return the matching songs from our indexed documents.

As mentioned earlier, our frontend is built using React JS with Tailwind for CSS styling. We kept the frontend simple as a single page application. Upon the user submiting their query, we send a request from our frontend to the exposed endpoint in the backend a receive back matching song objects. Our frontend then organizes these song objects into individual custom React Song components and displays them for the user to examine. Each song component displays information such as song title, artist, release date, and lyrics in a simple and user-friendly format.

# Usage:

Those interested in running the tool locally should first clone this repository. They should then create a Pyserini environment with Conda and can follow the relevant portion of instructions from this document: https://docs.google.com/document/d/1-GCSskRoyvmEjrtSTWEuVlyWBX-5vs9oxHJifly7gIc/edit?tab=t.0#heading=h.b3rerahcv34p to do so. To this environment, they can install the necessary dependencies found in backend\requirements.txt. After installing all dependincies, they can run the backend\data\process_song_data.py script to process the songs.csv data set and build an index. Once the index is built, they can run the backend server by using the "flask run --debug" command from the backend directory.

To run the frontend, they should first run "npm install" from the frontend directory. After all dependencies are installed, they can run "npm run dev" from the frontend directory to start the frontend server locally. At this point with both the backend and frontend server running, the tool is ready to be used.

Viewing the frontend from a web browser, users can enter their song query in the marked search area and hit the search button to look for matching songs. The retrieved songs will be displayed as a list below with information for each song such as title, artists, and release date. To conserve space, song lyrics are collapsed by default but can be expanded using the '+' button for each song where matching query terms are highlighted.

Users can also specify advanced search options such as how many songs to retrieve and which search algorithm to use. For each search algorithm, users can specify specific paramters such as K1 and B for BM25.
