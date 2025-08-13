import MovieCard from "@/components/MovieCard";
import React, { useState, useEffect } from "react";

const MovieList = ({ moviesData, page, setPage }) => {
  const maxPages =
    moviesData.movies.length > 0
      ? Math.floor(moviesData.total / moviesData.movies.length)
      : 1;

  const [pageInput, setPageInput] = useState(page);

  useEffect(() => {
    setPageInput(page);
  }, [page]);

  const uniqueMovies = moviesData.movies.filter(
    (movie, index, self) =>
      index === self.findIndex((m) => m.imdbID === movie.imdbID)
  );

  function handleInputChange(e) {
    const value = e.target.value;
    if (value === "") {
      setPageInput("");
      return;
    }
    const num = Number(value);
    if (!isNaN(num)) {
      setPageInput(num);
    }
  }

  function commitPageChange(newPage) {
    let num = Number(newPage);
    if (isNaN(num) || num < 1) num = 1;
    if (num > maxPages) num = maxPages;
    setPage(num);
  }

  function handleInputBlur() {
    commitPageChange(pageInput);
  }

  return (
    <div className="flex flex-col items-end gap-5 px-10">
      <div className="flex rounded-lg w-fit items-center">
        <IncrementButton
          increment={-1}
          handleChange={(newPage) => commitPageChange(newPage)}
          page={page}
          maxPages={maxPages}
        />
        <input
          type="number"
          value={pageInput}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleInputBlur();
          }}
          className="outline-0 w-10 text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        / <div className="px-3">{maxPages}</div>
        <IncrementButton
          increment={1}
          handleChange={(newPage) => commitPageChange(newPage)}
          page={page}
          maxPages={maxPages}
        />
      </div>
      <div className="flex flex-wrap gap-5 w-full justify-center">
        {uniqueMovies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
};

const IncrementButton = ({ increment, handleChange, page, maxPages }) => {
  return (
    <button
      onClick={() => {
        const newPage = Math.min(Math.max(page + increment, 1), maxPages);
        handleChange(newPage);
      }}
      className="bg-neutral-200 shadow-lg px-3 py-1 rounded-lg font-medium cursor-pointer"
    >
      {increment > 0 ? ">" : "<"}
    </button>
  );
};

export default MovieList;
