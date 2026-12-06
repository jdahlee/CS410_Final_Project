import { useState, useEffect } from "react";
import "./App.css";
import { fetchMatchingSongs } from "./requests";
import Song from "./Song";

function App() {
  const [query, setQuery] = useState("");
  const [matchingSongs, setMatchingSongs] = useState([]);
  const [mathcingSongsElements, setMatchingSongsElements] = useState([]);
  const [searchAlgorithmKey, setSearchAlgorithmKey] = useState(1);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [showAboutSection, setShowAboutSection] = useState(false);
  const [topK, setTopK] = useState(5);

  const [bm25K1, setbm25K1] = useState(0.9);
  const [bm25B, setBm25B] = useState(0.4);
  const [rm3OgQWeight, setRm3OgQWeight] = useState(0.5);
  const [rm3ExpansionTerms, setRm3ExpansionTerms] = useState(10);
  const [qldMu, setQldMu] = useState(1000);

  const handleFetchMatchingSongs = async () => {
    setMatchingSongsElements(<Song placeHolder={true} />);
    const searchAlgorithmDict = {
      1: "bm25",
      2: "rm3",
      3: "qld",
    };
    const searchAlg = searchAlgorithmDict[searchAlgorithmKey];

    const response = await fetchMatchingSongs(
      query,
      topK,
      searchAlg,
      bm25K1,
      bm25B,
      rm3OgQWeight,
      rm3ExpansionTerms,
      qldMu
    );
    if (response?.error) {
      alert(response.error);
    } else {
      setMatchingSongs(response.results);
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
          query={query}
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
        <div className="w-full mt-10 mb-4 grid justify-center space-y-2">
          <div className={`w-full grid p-3 ${borderStyles}`}>
            {showAboutSection ? (
              <div className="max-w-lg">
                <div className="w-full flex justify-between mb-3">
                  <span className="text-black">About: </span>
                  <span
                    onClick={() => setShowAboutSection(false)}
                    className={expandButtonStyles}
                    title="Click to close about section"
                  >
                    -
                  </span>
                </div>
                <div>
                  <p>
                    Welcome to the CS 410 Song Finder!
                    <br />
                    <br />
                    The purpose of this tool is to address the problem of not
                    being able to remember the name of a song despite having a
                    portion of the lyrics stuck in your head.
                    <br />
                    <br />
                    To use the tool, simply enter the portion of the lyrics that
                    you remember into the textarea below and hit the search
                    button. Matching songs will be displayed below and you can
                    click between them to see if any match the song in your
                    head.
                    <br />
                    *Note that lyrics are collapsed by default but can be
                    expanded with the associated plus button for each song.
                    <br />
                    <br />
                    If the intended song is not found or you're just interested,
                    you can also expand the advanced search options to customize
                    your search such as increasing the number of songs retrieved
                    or changing the search algorithm and its associated
                    paramters.
                  </p>
                </div>
              </div>
            ) : (
              <div className="w-full flex justify-between mb-3">
                <span className="text-black">About: </span>
                <span
                  onClick={() => setShowAboutSection(true)}
                  className={expandButtonStyles}
                  title="Click to open about section"
                >
                  +
                </span>
              </div>
            )}
          </div>
          <div className="flex">
            <span className="mr-3">
              <textarea
                id="lyrics query"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter your song query here"
                className={`w-md h-20 p-4 text-center text-black ${borderStyles}`}
              ></textarea>
            </span>
            <span className="h-20">
              <button
                onClick={handleFetchMatchingSongs}
                className={`${buttonStyles} h-full`}
                title="Search for matching songs"
              >
                Search
              </button>
            </span>
          </div>
          {showAdvancedOptions ? (
            <div className={`w-full grid p-3 ${borderStyles}`}>
              <div className="w-full flex justify-between mb-3">
                <span className="text-black">Advanced options: </span>
                <span
                  onClick={() => setShowAdvancedOptions(false)}
                  className={expandButtonStyles}
                  title="Click to close advanced options"
                >
                  -
                </span>
              </div>
              <div className="grid justify-left pl-5">
                <div className="flex mb-3 align-left">
                  <label className="mr-3 text-black">
                    Number of songs to retrieve:
                  </label>
                  <input
                    value={topK}
                    onChange={(e) => setTopK(e.target.value)}
                    className={`flex px-2 w-12 h-full text-black ${borderStyles}`}
                  ></input>
                </div>
                <div className="flex mb-3">
                  <label className="mr-3 text-black">Search algorithm:</label>
                  <select
                    value={searchAlgorithmKey}
                    onChange={(e) => setSearchAlgorithmKey(e.target.value)}
                    className={`hover:cursor-pointer text-black px-2 py-1 ${borderStyles}`}
                    title="Click to select searching algorithm"
                  >
                    <option value={1}>BM25</option>
                    <option value={2}>RM 3 pseudo-relevance feedback</option>
                    <option value={3}>
                      query likelihood with Dirichlet smoothing
                    </option>
                  </select>
                </div>
                <div className="flex mb-3 pl-6">
                  {searchAlgorithmKey == 1 ? (
                    <div>
                      <div className="flex mb-3 align-left">
                        <label className="mr-3 text-black">K1:</label>
                        <input
                          value={bm25K1}
                          onChange={(e) => setbm25K1(e.target.value)}
                          className={`flex px-2 w-12 h-full text-black ${borderStyles}`}
                        ></input>
                      </div>
                      <div className="flex mb-3 align-left">
                        <label className="mr-3 text-black">B:</label>
                        <input
                          value={bm25B}
                          onChange={(e) => setBm25B(e.target.value)}
                          className={`flex px-2 w-12 h-full text-black ${borderStyles}`}
                        ></input>
                      </div>
                    </div>
                  ) : searchAlgorithmKey == 2 ? (
                    <div>
                      <div className="flex mb-3 align-left">
                        <label className="mr-3 text-black">
                          Expansion terms:
                        </label>
                        <input
                          value={rm3ExpansionTerms}
                          onChange={(e) => setRm3ExpansionTerms(e.target.value)}
                          className={`flex px-2 w-12 h-full text-black ${borderStyles}`}
                        ></input>
                      </div>
                      <div className="flex mb-3 align-left">
                        <label className="mr-3 text-black">
                          Original query weight:
                        </label>
                        <input
                          value={rm3OgQWeight}
                          onChange={(e) => setRm3OgQWeight(e.target.value)}
                          className={`flex px-2 w-12 h-full text-black ${borderStyles}`}
                        ></input>
                      </div>
                    </div>
                  ) : (
                    <div className="flex mb-3 align-left">
                      <label className="mr-3 text-black">Mu:</label>
                      <input
                        value={qldMu}
                        onChange={(e) => setQldMu(e.target.value)}
                        className={`flex px-2 w-18 h-full text-black ${borderStyles}`}
                      ></input>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className={`w-full flex justify-between p-3 ${borderStyles}`}>
              <span className="text-black">Advanced options:</span>
              <span
                onClick={() => setShowAdvancedOptions(true)}
                className={expandButtonStyles}
                title="Click to see advanced search options"
              >
                +
              </span>
            </div>
          )}
        </div>
        <div className="w-lg justify-self-center my-6">
          {mathcingSongsElements}
        </div>
      </div>
    </>
  );
}

export default App;
