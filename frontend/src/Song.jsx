import "./App.css";
import { useState } from "react";

function Song({
  albumName = "",
  artistNames = "",
  lyrics = "",
  duration = "",
  matchScore = "",
  releaseDate = "",
  trackName = "",
  placeHolder = false,
}) {
  const [displayLyrics, setDisplayLyrics] = useState(false);

  const attributeStyles = "flex w-full justify-left my-1";
  const labelStyles = "text-black text-left font-semibold mr-4";
  const contentStyles = "text-left";
  const lyricsExpandButtonStyles =
    "hover:cursor-pointer hover:text-black text-xl font-semibold";

  return (
    <div className={`grid w-full my-6 ${placeHolder ? "animate-pulse" : ""}`}>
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
            >
              -
            </span>
          </div>
          <div className="mt-3">{lyrics}</div>
        </div>
      ) : (
        <div className="grid w-full">
          <div className="flex w-full justify-between">
            <span className={labelStyles}>Lyrics:</span>
            <span
              className={lyricsExpandButtonStyles}
              onClick={() => setDisplayLyrics(true)}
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
