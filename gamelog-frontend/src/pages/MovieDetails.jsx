import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // 🌟 Added Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const OMDB_KEY = '72668c1c';
  const fallbackPosterUrl = '/images/no-poster.png';

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(`https://www.omdbapi.com/?i=${id}&plot=full&apikey=${OMDB_KEY}`);

        if (response.data && response.data.Response === "False") {
            setError("404_NOT_FOUND");
        } else {
            setMovie(response.data);
        }
      } catch (error) {
        console.error("Error fetching movie details:", error);
        setError("API_ERROR");
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  // 🌟 Added input styling for the modal
  const inputStyle = {
    width: '100%', padding: '10px', backgroundColor: '#212833', border: '1px solid #2c323d',
    borderRadius: '4px', color: 'white', marginBottom: '15px', outline: 'none', fontFamily: 'inherit'
  };

  // ==========================================
  // ERROR RENDERING
  // ==========================================
  if (loading) return <div style={{ color: 'white', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.5rem', backgroundColor: '#0e1015' }}>Loading Movie Data...</div>;

  if (error === "404_NOT_FOUND") {
    return (
      <div style={{ color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundColor: '#0e1015' }}>
        <h1 style={{ fontSize: '4rem', margin: '0 0 10px 0', color: '#fbbf24' }}>404</h1>
        <h2>Oops! Movie Not Found</h2>
        <p style={{ color: '#888', marginBottom: '20px' }}>We couldn't find a movie with that ID.</p>
        <button onClick={() => navigate(-1)} style={{ padding: '10px 20px', backgroundColor: '#212833', color: 'white', border: '1px solid #2c323d', borderRadius: '5px', cursor: 'pointer' }}>🔙 Go Back</button>
      </div>
    );
  }

  if (error === "API_ERROR") {
    return (
      <div style={{ color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundColor: '#0e1015' }}>
        <h1 style={{ fontSize: '3rem', margin: '0 0 10px 0', color: '#E50914' }}>Service Unavailable</h1>
        <p style={{ color: '#888', marginBottom: '20px' }}>Our movie provider is currently down. Please try again later.</p>
        <button onClick={() => window.location.reload()} style={{ padding: '10px 20px', backgroundColor: '#E50914', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>🔄 Retry</button>
      </div>
    );
  }

  return (
    <div style={{ color: 'white', minHeight: '100vh', backgroundColor: '#0e1015', padding: '40px 20px' }}>

      <button onClick={() => navigate(-1)} style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', marginBottom: '30px' }}>
        🔙 Go Back
      </button>

      <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', gap: '40px', flexWrap: 'wrap' }}>

        <div style={{ width: '300px', flexShrink: 0 }}>
          {movie.Poster !== "N/A" ? (
             <img
               src={movie.Poster}
               alt={movie.Title}
               style={{ width: '100%', borderRadius: '8px', boxShadow: '0 8px 16px rgba(0,0,0,0.6)', border: '1px solid #2c323d' }}
               onError={(e) => {
                 e.target.onerror = null;
                 e.target.src = fallbackPosterUrl;
               }}
             />
          ) : (
             <div style={{ width: '100%', height: '450px', backgroundColor: '#181b22', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #2c323d', borderRadius: '8px' }}>No Image</div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>

            {/* 🌟 THIS BUTTON NOW OPENS THE MODAL */}
            <button
              onClick={() => setIsModalOpen(true)}
              style={{
                width: '100%', padding: '12px', backgroundColor: '#fbbf24', color: '#12141a', border: 'none', borderRadius: '6px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer'
              }}
            >
              🎬 Log or Review Movie
            </button>

            <a
                href={`https://www.netflix.com/search?q=${encodeURIComponent(movie.Title)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: '#E50914', color: 'white', textDecoration: 'none', padding: '12px', borderRadius: '6px', fontSize: '1rem', fontWeight: 'bold', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', transition: 'background-color 0.2s' }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#b80710'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#E50914'}
            >
                ▶ Watch on Netflix
            </a>
          </div>
        </div>

        <div style={{ flex: 1, minWidth: '300px' }}>
          <h1 style={{ fontSize: '3.5rem', margin: '0 0 10px 0', fontWeight: '800' }}>{movie.Title}</h1>

          <div style={{ color: '#fbbf24', fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '10px' }}>
            ⭐ {movie.imdbRating} / 10
          </div>

          <div style={{ color: '#888', marginBottom: '25px', fontSize: '1.1rem' }}>
            {movie.Year} • {movie.Rated} • {movie.Runtime} • {movie.Genre}
          </div>

          <p style={{ lineHeight: '1.7', fontSize: '1.1rem', color: '#ccc', marginBottom: '20px' }}>
            {movie.Plot !== "N/A" ? movie.Plot : "No synopsis available."}
          </p>

          <div style={{ backgroundColor: '#181b22', padding: '20px', borderRadius: '8px', border: '1px solid #2c323d' }}>
            <p style={{ margin: '0 0 10px 0' }}><strong style={{ color: '#fff' }}>Director:</strong> <span style={{ color: '#aaa' }}>{movie.Director}</span></p>
            <p style={{ margin: '0 0 10px 0' }}><strong style={{ color: '#fff' }}>Writers:</strong> <span style={{ color: '#aaa' }}>{movie.Writer}</span></p>
            <p style={{ margin: '0' }}><strong style={{ color: '#fff' }}>Cast:</strong> <span style={{ color: '#aaa' }}>{movie.Actors}</span></p>
          </div>
        </div>
      </div>

      {/* ========================================= */}
      {/* 🌟 THE LOG MOVIE MODAL (POP-UP)           */}
      {/* ========================================= */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.85)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: '#181b22', width: '100%', maxWidth: '500px', borderRadius: '8px', border: '1px solid #2c323d', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '20px', borderBottom: '1px solid #2c323d', backgroundColor: '#12141a' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>I watched <strong>{movie.Title}</strong></h3>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            </div>

            <div style={{ padding: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px', color: '#aaa', fontSize: '0.9rem' }}>Status</label>
              <select style={inputStyle}>
                <option value="watched">Watched</option>
                <option value="watching">Watching</option>
                <option value="watchlist">Watchlist</option>
                <option value="abandoned">Abandoned</option>
              </select>

              <label style={{ display: 'block', marginBottom: '5px', color: '#aaa', fontSize: '0.9rem' }}>Your Rating</label>
              <select style={inputStyle}>
                <option value="5">⭐⭐⭐⭐⭐ Masterpiece</option>
                <option value="4">⭐⭐⭐⭐ Great</option>
                <option value="3">⭐⭐⭐ Good</option>
                <option value="2">⭐⭐ Okay</option>
                <option value="1">⭐ Poor</option>
              </select>

              <label style={{ display: 'block', marginBottom: '5px', color: '#aaa', fontSize: '0.9rem' }}>Review (Optional)</label>
              <textarea placeholder="What did you think of the movie?" style={{ ...inputStyle, height: '100px', resize: 'vertical' }} />

              <button onClick={() => { alert("Database connection coming soon!"); setIsModalOpen(false); }} style={{ width: '100%', padding: '12px', backgroundColor: '#fbbf24', color: '#12141a', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }}>
                Save to Database
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default MovieDetails;