import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const OMDB_KEY = '72668c1c';

  // ==========================================
  // 🌟 A ROBUST, REUSABLE LOCAL FALLBACK IMAGE
  // Assumes you have an asset at: /public/images/no-poster.png
  // ==========================================
  const fallbackPosterUrl = '/images/no-poster.png';

  const trendingGames = [
    { id: 1, title: "Resident Evil 4", cover: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5xex.png" },
    { id: 2, title: "Resident Evil 2", cover: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1icf.png" },
    { id: 3, title: "Resident Evil Village", cover: "https://images.igdb.com/igdb/image/upload/t_cover_big/co2xku.png" },
    { id: 4, title: "Elden Ring", cover: "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.png" },
    { id: 5, title: "Cyberpunk 2077", cover: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rft.png" },
    { id: 6, title: "Baldur's Gate 3", cover: "https://images.igdb.com/igdb/image/upload/t_cover_big/co670h.png" },
  ];

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      try {
        const response = await axios.get(`https://www.omdbapi.com/?s=2024&type=movie&apikey=${OMDB_KEY}`);
        if (response.data.Response === "True") {
          setTrendingMovies(response.data.Search.slice(0, 6));
        }
      } catch (error) {
        console.error("Error fetching dashboard movies:", error);
      }
    };
    fetchTrendingMovies();
  }, []);

  const cardStyle = {
    borderRadius: '6px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    border: '1px solid transparent',
  };

  const onHover = (e, color) => {
    e.currentTarget.style.transform = 'translateY(-4px)';
    e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.5)';
    e.currentTarget.style.borderColor = color;
  };

  const onLeave = (e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = 'none';
    e.currentTarget.style.borderColor = 'transparent';
  };

  return (
    <div style={{ backgroundColor: '#12141a', minHeight: '100vh', paddingBottom: '80px' }}>

      {/* Hero Section */}
      <div style={{
        position: 'relative', padding: '80px 40px 60px 40px', borderBottom: '1px solid #2c323d',
        overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'flex-start'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'url(https://images.igdb.com/igdb/image/upload/t_1080p/ar1ntq.jpg)',
          backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.1, zIndex: 0
        }}></div>

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', width: '100%', margin: '0 auto' }}>
          <h1 style={{ fontSize: '5.5rem', fontWeight: '800', color: 'white', margin: '0 0 10px 0', letterSpacing: '-2px' }}>
            Backloggd
          </h1>
          <h2 style={{ fontSize: '1.8rem', color: '#93a5cd', fontWeight: '400', margin: '0 0 40px 0' }}>
            Discover, collect, analyze your games <span style={{color: '#fbbf24'}}> & movies</span>
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <Link to="/register">
              <button style={{
                backgroundColor: '#db2756', color: 'white', border: 'none',
                padding: '12px 24px', borderRadius: '4px', fontSize: '1rem',
                fontWeight: 'bold', cursor: 'pointer'
              }}>
                Create a free account
              </button>
            </Link>
            <Link to="/movies">
               <button style={{
                backgroundColor: 'transparent', color: '#fbbf24', border: '2px solid #fbbf24',
                padding: '10px 24px', borderRadius: '4px', fontSize: '1rem',
                fontWeight: 'bold', cursor: 'pointer'
              }}>
                Browse Movies
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* GAMES SECTION */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 40px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '1.3rem', color: '#e0e0e0', margin: 0, fontWeight: '500' }}>
             🎮 Recently trending games
          </h3>
          <Link to="/search" style={{ color: '#888', fontSize: '0.9rem', textDecoration: 'none' }}>See More</Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '15px' }}>
          {trendingGames.map((game) => (
            <Link to={`/game/${game.id}`} key={game.id} style={{ display: 'block' }}>
              <div
                style={cardStyle}
                onMouseOver={(e) => onHover(e, '#db2756')}
                onMouseOut={onLeave}
              >
                <img src={game.cover} alt={game.title} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', display: 'block' }} />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* MOVIES SECTION */}
      <div style={{ maxWidth: '1200px', margin: '40px auto 0', padding: '0 40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '1.3rem', color: '#e0e0e0', margin: 0, fontWeight: '500' }}>
             🍿 Recently trending movies
          </h3>
          <Link to="/movies" style={{ color: '#888', fontSize: '0.9rem', textDecoration: 'none' }}>See More</Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '15px' }}>
          {trendingMovies.map((movie) => (
            <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID} style={{ display: 'block' }}>
              <div
                style={cardStyle}
                onMouseOver={(e) => onHover(e, '#fbbf24')}
                onMouseOut={onLeave}
              >
                <img
                    // ===================================================
                    // 🌟 IMPROVED: RELIES ON LOCAL PROJECT FILE
                    // ===================================================
                    src={movie.Poster !== "N/A" ? movie.Poster : fallbackPosterUrl}
                    alt={movie.Title}
                    style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', display: 'block' }}
                    // Added the local fallback trick right here!
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = fallbackPosterUrl;
                    }}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Dashboard;