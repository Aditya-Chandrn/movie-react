import axios from "axios";

const API_KEY = import.meta.env.VITE_API_KEY;

export async function searchApiCall(searchText, page, signal) {
  const url = `https://www.omdbapi.com/?s=${encodeURIComponent(
    searchText
  )}&apikey=${API_KEY}&page=${page}&r=json&type=movie`;

  try {
    const result = await axios.get(url, {
      signal,
      headers: { Accept: "application/json" },
    });

    if (result.status / 100 === 2)
      return {
        status: true,
        data: { movies: result.data.Search, total: result.data.totalResults },
      };
    else
      return {
        status: false,
        message: `Unable to fetch data for search text "${searchText}"`,
      };
  } catch (error) {
    console.error(error);

    return {
      status: false,
      message: `Error fetching search results `,
    };
  }
}
