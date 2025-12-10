import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(0);

  const ITEMS_PER_PAGE = 16;

  useEffect(() => {
    fetch("https://api.tvmaze.com/shows")
      .then((res) => res.json())
      .then((data) => {
        // Slice data based on page number
        const start = page * ITEMS_PER_PAGE;
        const end = start + ITEMS_PER_PAGE;
        setMovies(data.slice(start, end));
      });
  }, [page]); // << page changes refetch data

  const nextPage = () => {
    setPage(page + 1);
  };

  const prevPage = () => {
    if (page > 0) {
      setPage(page - 1);
    }
  };

  return (
    <div className="home-container">
      <h2 className="heading">Popular Movies</h2>

      <div className="grid">
        {movies.map((movie) => (
          <Link to={`/movie/${movie.id}`} className="card" key={movie.id}>
            <img src={movie.image?.medium} alt={movie.name} />
            <h3>{movie.name}</h3>
            <p>⭐ {movie.rating?.average || "N/A"}</p>
          </Link>
        ))}
      </div>

      {/* Pagination arrows */}
      <div className="pagination">
        <button onClick={prevPage} disabled={page === 0}>
          ⬅ Previous
        </button>

        <button onClick={nextPage}>
          Next ➡
        </button>
      </div>
    </div>
  );
};

export default Home;
