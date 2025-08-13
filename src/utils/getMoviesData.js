import { searchApiCall } from "@/apiCalls/searchApiCall";

export async function getPopularMovies(signal) {
  const DEFAULT_POPULAR_SEARCH_TEXT = "marvel";

  let popularMoviesData = JSON.parse(localStorage.getItem("popularMovies"));
  let result = { status: true, data: popularMoviesData };

  if (!popularMoviesData) {
    result = await searchApiCall(DEFAULT_POPULAR_SEARCH_TEXT, 1, signal);
    if (result.status)
      localStorage.setItem(
        "popularMovies",
        JSON.stringify({
          movies: result.data.movies,
          total: result.data.movies.length,
        })
      );
  }

  return result;
}
