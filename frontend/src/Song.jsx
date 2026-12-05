import "./App.css";
import { useState } from "react";
import { stopWords } from "./stopwords";

function Song({
  albumName = "",
  artistNames = "",
  lyrics = "",
  duration = "",
  matchScore = "",
  releaseDate = "",
  trackName = "",
  placeHolder = false,
  query = "",
}) {
  const [displayLyrics, setDisplayLyrics] = useState(false);
  const [ignoreStopWords, setIgnoreStopWords] = useState(false);

  const renderLyrics = (lyrics, query, ignoreStopWords) => {
    if (lyrics.length == 0 || query.length == 0) {
      return <></>;
    }

    const querySet = new Set(
      query
        .toLowerCase()
        .split(" ")
        .map((w) => w.replace(/[^\p{L}\p{N}]/gu, ""))
    );
    if (ignoreStopWords) {
      stopWords.forEach((word) => querySet.delete(word));
    }

    const renderedLyrics = lyrics.split(/(\s+)/).map((word, i) => {
      const cleanedWord = word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

      const matchingWord = querySet.has(cleanedWord);
      return (
        <span
          className={`${matchingWord ? "bg-yellow-200" : ""}`}
          key={`${trackName}-lyrics-${i}`}
        >
          {word}
        </span>
      );
    });

    return renderedLyrics;
  };

  const renderedLyrics = renderLyrics(lyrics, query, ignoreStopWords);

  const attributeStyles = "flex w-full justify-left my-1";
  const labelStyles = "text-black text-left font-semibold mr-4";
  const contentStyles = "text-left";
  const lyricsExpandButtonStyles =
    "hover:cursor-pointer hover:text-black text-xl font-semibold";
  const borderStyles = "border-2 rounded border-slate-500";

  return (
    <div
      className={`grid w-full my-3 p-3 ${
        placeHolder ? "animate-pulse" : borderStyles
      }`}
    >
      <div className={attributeStyles}>
        <span className={labelStyles}>Track:</span>
        <span className={contentStyles}>
          {placeHolder ? "" : trackName + " (" + releaseDate + ")"}
        </span>
      </div>

      <div className={attributeStyles}>
        <span className={labelStyles}>Score:</span>
        <span className={contentStyles}>{matchScore}</span>
      </div>

      <div className={attributeStyles}>
        <span className={labelStyles}>Album name:</span>
        <span className={contentStyles}>{albumName}</span>
      </div>

      <div className={attributeStyles}>
        <span className={labelStyles}>Artist name(s):</span>
        <span className={contentStyles}>{artistNames}</span>
      </div>

      {displayLyrics ? (
        <div className="grid w-full">
          <div className="flex w-full justify-between">
            <span className={labelStyles}>Lyrics:</span>
            <span
              className={lyricsExpandButtonStyles}
              onClick={() => setDisplayLyrics(false)}
              title="Click to close lyrics"
            >
              -
            </span>
          </div>
          <div className="flex mt-1 pl-3 align-middle">
            <label className={`mr-3 ${labelStyles}`}>Ignore stopwords:</label>
            <span className="pt-1">
              <input
                value={ignoreStopWords}
                onChange={(e) => setIgnoreStopWords(e.target.checked)}
                className={`w-4 h-4 self-center hover:cursor-pointer ${borderStyles}`}
                type="checkbox"
              ></input>
            </span>
          </div>
          <div className="mt-3">{renderedLyrics}</div>
        </div>
      ) : (
        <div className="grid w-full">
          <div className="flex w-full justify-between">
            <span className={labelStyles}>Lyrics:</span>
            <span
              className={lyricsExpandButtonStyles}
              onClick={() => setDisplayLyrics(true)}
              title="Click to see lyrics"
            >
              +
            </span>
          </div>
        </div>
      )}
      <div></div>
    </div>
  );
}

export default Song;
