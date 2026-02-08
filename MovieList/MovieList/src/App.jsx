import { useState, useCallback } from "react";
import "./App.css";
import ErrorBoundary from "./ErrorBoundary";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  const API_KEY = "6b395f4";

  const handleSearchChange = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" && search.trim()) {
        fetch(`https://www.omdbapi.com/?s=${search}&apikey=${API_KEY}`)
          .then((res) => res.json())
          .then((data) => {
            if (data.Response === "True") {
              setMovies(data.Search);
            } else {
              setMovies([]);
            }
          })
          .catch(() => setMovies([]));
      }
    },
    [search],
  );

  return (
    <ErrorBoundary>
      <div className="app">
        <h1 className="title">Movie Explorer</h1>

        <input
          className="search-input"
          type="text"
          placeholder="Search for movies..."
          value={search}
          onChange={handleSearchChange}
          onKeyDown={handleKeyDown}
        />

        <div className="movie-grid">
          {movies.map((movie) => (
            <div className="movie-card" key={movie.imdbID}>
              {movie.Poster !== "N/A" ? (
                <img src={movie.Poster} alt={movie.Title} />
              ) : (
                <div className="no-poster">No Image</div>
              )}
              <div className="movie-info">
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;
