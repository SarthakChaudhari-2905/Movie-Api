import React from "react";
import { Link } from "react-router-dom";
import movies from "../data/movies";
import "./MovieList.css";

const MovieList = () => {
  return (
    <div className="movie-container">
      <h2>Movies</h2>
      <div className="grid">
        {movies.map((movie) => (
          <Link to={`/movie/${movie.id}`} key={movie.id} className="card">
            <img src={movie.img} alt={movie.title} />
            <h3>{movie.title}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MovieList;
