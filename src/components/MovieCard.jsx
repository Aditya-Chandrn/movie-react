import Badge from "@/components/Badge";
import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div className="flex flex-col w-60 items-start gap-2 hover:scale-103 transition ease-in-out duration-300 cursor-pointer">
      <img
        src={movie.Poster}
        alt={movie.Title}
        title={movie.Title}
        className="h-90 aspect-2/3"
      />
      <div className="font-bold text-center w-full h-12 break-words line-clamp-2">
        {movie.Title}
      </div>
      <div className="flex justify-between w-full items-end">
        <Badge
          text={movie.Type.replace(
            /\w\S*/g,
            (text) =>
              text.charAt(0).toUpperCase() + text.substring(1).toLowerCase()
          )}
        />
        <div className="text-sm font-medium">{movie.Year}</div>
      </div>
    </div>
  );
};

export default MovieCard;
