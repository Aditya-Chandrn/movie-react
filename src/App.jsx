import { useEffect, useRef, useState } from "react";
import "./App.css";
import Loader from "@/components/Loader";
import { searchApiCall } from "@/apiCalls/searchApiCall";
import MovieList from "@/components/MovieList";
import Search from "@/components/Search";
import { getPopularMovies } from "@/utils/getMoviesData";

const App = () => {
  const [searchText, setSearchText] = useState("");
  const [moviesData, setMoviesData] = useState({ movies: [], total: 0 });
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);

  const controllerRef = useRef(null);
  const debounceRef = useRef(null);

  async function getSearchData(signal, popular = false) {
    setIsLoading(true);
    let result;

    if (popular) result = await getPopularMovies(signal);
    else result = await searchApiCall(searchText, page, signal);

    if (result.status) {
      if (result.data) {
        setMoviesData(result.data);
        setErrorMessage();
      } else setErrorMessage(`No movie found with name "${searchText}"`);
    } else setErrorMessage(result.message);
    setIsLoading(false);
  }

  useEffect(() => {
    const controller = new AbortController();
    getSearchData(controller.signal, true);
  }, []);

  useEffect(() => {
    setPage(1);
  }, [searchText]);

  useEffect(() => {
    if (!searchText.trim()) return;

    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (controllerRef.current) controllerRef.current.abort(0);

      const controller = new AbortController();
      controllerRef.current = controller;

      getSearchData(controller.signal);
    }, 1000);

    return () => clearTimeout(debounceRef.current);
  }, [searchText, page]);

  return (
    <div className="flex flex-col px-[10%] pt-5 pb-10 items-center gap-5">
      <Search searchText={searchText} setSearchText={setSearchText} />
      {isLoading && <Loader />}
      {!isLoading && errorMessage && (
        <div className="text-5xl mt-40 text-red-500">{errorMessage}</div>
      )}{" "}
      {!isLoading && !errorMessage && (
        <MovieList moviesData={moviesData} page={page} setPage={setPage} />
      )}
    </div>
  );
};

export default App;
