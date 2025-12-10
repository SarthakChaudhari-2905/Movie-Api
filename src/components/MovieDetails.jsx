import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./MovieDetails.css";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://api.tvmaze.com/shows/${id}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  if (!movie) return <h2 style={{ color: "#fff", padding: "20px" }}>Loading...</h2>;

  return (
    <div className="details-container">
      
      {/* LEFT SIDE - POSTER */}
      <div className="details-left">
        <img src={movie.image?.original} alt={movie.name} />
      </div>

      {/* RIGHT SIDE - CONTENT */}
      <div className="details-right">
        <h2>{movie.name}</h2>
        
        <p className="rating">⭐ Rating: {movie.rating?.average || "N/A"}</p>

        {/* Summary HTML from API */}
        <div
          className="summary"
          dangerouslySetInnerHTML={{ __html: movie.summary }}
        ></div>

        <button
          className="book-btn"
          onClick={() => navigate(`/book/${movie.id}`)}
        >
          Book Seat
        </button>
      </div>

    </div>
  );
};

export default MovieDetails;
