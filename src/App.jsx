
import { useState, useEffect, use } from "react";
import {useDebounce} from "react-use";
import "./index.css";
import Search_bar from "./Components/Search_bar";
import Spinner from "./Components/Spinner";
import Movie_card from "./Components/Movie_card";
import { updateSearchCount } from "./appwrite";
import { getTrendingSearches } from "./appwrite";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_APP_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  }
};

const App = () => {
  const [search, setSearch] = useState("");
  const [movieslist, setMovieslist] = useState([]);
  const [trendingSearches, setTrendingSearches] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [debouncedSearch , setdebouncedSearch] = useState("");

  const fetchTrendingSearches = async () => {
    try {
      const response = await 
        getTrendingSearches();
        setTrendingSearches(response);
      }
    catch (error) {
      console.error("Error fetching trending searches:", error);
    }
  }

  useDebounce(() => setdebouncedSearch(search), 500 , [search]);
  useEffect(() => {
    fetch_data(debouncedSearch);
  }, [debouncedSearch]);

  useEffect(() => {
    fetchTrendingSearches();
  }, [trendingSearches]);

  const fetch_data = async (query = "") => {
    setError("");
    setLoading(true);

    try {
      const endpoint = query 
      ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
      : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      setMovieslist(data.results);
      if(query && data.results.length > 0){
        await updateSearchCount(query, data.results[0]);
      } // Update search count in Appwrite database
      
    } catch (err) {
      console.log(`Error fetching data: ${err}`);
      setError("Failed to fetch movies. Please try again later.");
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <main>
      <div className="pattern"/>
        <div className="wrapper">
          <header>
            <img src="/hero.png" alt="Hero Banner" />

            <h1>
              Find{" "}
              <span className="bg-linear-to-r from-[#D6C7FF] to-[#AB8BFF] bg-clip-text text-transparent">
                Movies
              </span>{" "}
              You'll enjoy without the Hassle
            </h1>
            <Search_bar search={search} setSearch={setSearch} />
          </header>
          {trendingSearches.length > 0 && (
            <section className="trending">
              <h2 className="mb-10 mt-10">Trending Searches</h2>
              <ul>
              {trendingSearches.map((item , index) => (
                <li key={item.$id}>
                  <p>{index + 1}</p>
                  <img src={item.poster_url} alt={item.Search_term} />
                </li>
              ))}
              </ul>
            </section>
          )}
        
          <section className="all-movies">
        <h2 className="mt-5 mb-5">All Movies</h2>

        {loading ? (
          <Spinner />
        ) : error ? (
          <p className="text-red-500 text-xl">{error}</p>
        ) : (
          <div>
            <ul>
              {movieslist.map((movie) => (
               <Movie_card key={movie.id} movie={movie} />
              ))}
            </ul>
          </div>
        )}
      </section>
        </div>

      
    </main>
  );
};
export default App;