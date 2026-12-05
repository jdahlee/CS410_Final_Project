import { useState, useEffect } from "react";
import "./App.css";
import { health, fetchMatchingSongs } from "./requests";
import Song from "./Song";

function App() {
  const [query, setQuery] = useState("");
  const [matchingSongs, setMatchingSongs] = useState([]);
  const [mathcingSongsElements, setMatchingSongsElements] = useState([]);
  const [searchAlgorithmKey, setSearchAlgorithmKey] = useState(1);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [topK, setTopK] = useState(5);

  const searchAlgorithmDict = {
    1: "bm25",
    2: "rm3",
    3: "qld",
  };

  const handleFetchMatchingSongs = async () => {
    setMatchingSongsElements(<Song placeHolder={true} />);
    const searchAlg = searchAlgorithmDict[searchAlgorithmKey];
    const response = await fetchMatchingSongs(query, topK, searchAlg);
    if (response?.error) {
      alert(response?.error);
    } else {
      setMatchingSongs(response.results);
      console.log("results", response.results);
    }
  };

  useEffect(() => {
    setMatchingSongsElements(
      matchingSongs.map((s, i) => (
        <Song
          albumName={s.album_name}
          artistNames={s.artist_names}
          lyrics={s.contents}
          duration={s.duration}
          matchScore={s.match_score}
          releaseDate={s.release_date}
          trackName={s.track_name}
          key={i}
        />
      ))
    );
  }, [matchingSongs]);

  const borderStyles = "border-2 rounded border-slate-500";
  const buttonStyles =
    "px-6 py-3 justify-self-center text-black bg-sky-100 hover:bg-sky-200 hover:cursor-pointer " +
    borderStyles;
  const expandButtonStyles =
    "hover:cursor-pointer hover:text-black text-xl font-semibold";

  return (
    <>
      <div className="w-full h-full p-5">
        <div className="w-full my-10">
          <h1>CS 410 Song Finder</h1>
        </div>
        <div className="w-full my-10 grid justify-center space-y-4">
          <textarea
            id="lyrics query"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter your song query here"
            className={`w-lg h-20 p-4 text-center text-black ${borderStyles}`}
          ></textarea>
          <button onClick={handleFetchMatchingSongs} className={buttonStyles}>
            Search
          </button>
          {showAdvancedOptions ? (
            <div className="w-full grid">
              <div className="w-full flex justify-between mb-3">
                <span>Advanced options:</span>
                <span
                  onClick={() => setShowAdvancedOptions(false)}
                  className={expandButtonStyles}
                >
                  -
                </span>
              </div>
              <div className="grid justify-left pl-5">
                <div className="flex mb-3 align">
                  <label className="mr-3">Number of songs to retrieve:</label>
                  <input
                    value={topK}
                    onChange={(e) => setTopK(e.target.value)}
                    className={`flex px-2 w-12 h-full ${borderStyles}`}
                  ></input>
                </div>
                <div className="flex mb-3">
                  <label className="mr-3">Search algorithm:</label>
                  <select
                    value={searchAlgorithmKey}
                    onChange={(e) => setSearchAlgorithmKey(e.target.value)}
                  >
                    <option value={1}>BM25</option>
                    <option value={2}>RM 3</option>
                    <option value={3}>QLD</option>
                  </select>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full flex justify-between">
              <span>Advanced options</span>
              <span
                onClick={() => setShowAdvancedOptions(true)}
                className={expandButtonStyles}
              >
                +
              </span>
            </div>
          )}
        </div>
        <div className="w-lg justify-self-center my-10">
          {mathcingSongsElements}
        </div>
        {/* <button onClick={health} className={buttonStyles}>
          Health check
        </button> */}
      </div>
    </>
  );
}

export default App;
