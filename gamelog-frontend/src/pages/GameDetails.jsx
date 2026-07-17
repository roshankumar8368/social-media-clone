import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function GameDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🚨 Emergency Bypass Keys 🚨
  const CLIENT_ID = 'cb4f3y2izdyeinab82bdvs7ulcodlv';
  const TOKEN = '9ubm9qvgw1zrci0powccrycy3d6vji';

  useEffect(() => {
    const fetchGameDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios({
          url: '/igdb/games',
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'text/plain',
            'Client-ID': CLIENT_ID,
            'Authorization': `Bearer ${TOKEN}`,
          },
          data: `where id = ${id}; fields name, summary, cover.url, artworks.url, total_rating, first_release_date, involved_companies.company.name, websites.url, websites.category;`
        });

        if (response.data && response.data.length > 0) {
          setGame(response.data[0]);
        } else {
          setError("404_NOT_FOUND");
        }
      } catch (error) {
        console.error("Error fetching game details:", error);
        setError("API_ERROR");
      } finally {
        setLoading(false);
      }
    };

    fetchGameDetails();
  }, [id]);

  const inputStyle = {
    width: '100%', padding: '10px', backgroundColor: '#212833', border: '1px solid #2c323d',
    borderRadius: '4px', color: 'white', marginBottom: '15px', outline: 'none', fontFamily: 'inherit'
  };

  if (loading) return <div style={{ color: 'white', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.5rem', backgroundColor: '#0e1015' }}>Loading Game Data...</div>;

  if (error === "404_NOT_FOUND") {
    return (
      <div style={{ color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundColor: '#0e1015' }}>
        <h1 style={{ fontSize: '4rem', margin: '0 0 10px 0', color: '#db2756' }}>404</h1>
        <h2>Oops! Game Not Found</h2>
        <p style={{ color: '#888', marginBottom: '20px' }}>The ID you entered doesn't match any game in our database.</p>
        <button onClick={() => navigate(-1)} style={{ padding: '10px 20px', backgroundColor: '#212833', color: 'white', border: '1px solid #2c323d', borderRadius: '5px', cursor: 'pointer' }}>🔙 Go Back</button>
      </div>
    );
  }

  if (error === "API_ERROR") {
    return (
      <div style={{ color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundColor: '#0e1015' }}>
        <h1 style={{ fontSize: '3rem', margin: '0 0 10px 0', color: '#fbbf24' }}>Service Unavailable</h1>
        <p style={{ color: '#888', marginBottom: '20px' }}>We are having trouble connecting to the gaming servers. Please try again later.</p>
        <button onClick={() => window.location.reload()} style={{ padding: '10px 20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>🔄 Retry</button>
      </div>
    );
  }

  const releaseYear = game.first_release_date ? new Date(game.first_release_date * 1000).getFullYear() : "Unknown";
  const developer = game.involved_companies?.length > 0 ? game.involved_companies[0].company.name : "Unknown Developer";
  const bannerUrl = game.artworks?.length > 0 ? game.artworks[0].url.replace('t_thumb', 't_1080p') : "https://images.igdb.com/igdb/image/upload/t_1080p/ar1ntq.jpg";
  const coverUrl = game.cover?.url ? game.cover.url.replace('t_thumb', 't_cover_big') : "";
  const formattedRating = game.total_rating ? (game.total_rating / 10).toFixed(1) : "N/A";

  let playLink = null;
  let visitLink = null;

  if (game.websites && game.websites.length > 0) {
      const storeSite = game.websites.find(w => w.category === 13 || w.category === 16 || w.category === 17);
      if (storeSite) playLink = storeSite.url;

      const officialSite = game.websites.find(w => w.category === 1);
      if (officialSite) visitLink = officialSite.url;
  }

  const encodedName = encodeURIComponent(game.name);

  if (!playLink) {
      playLink = `https://store.steampowered.com/search/?term=${encodedName}`;
  }

  if (!visitLink) {
      visitLink = `https://www.youtube.com/results?search_query=${encodedName}+gameplay+trailer`;
  }

  return (
    <div style={{ color: 'white', minHeight: '100vh', backgroundColor: '#0e1015' }}>
      <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 10 }}>
        <button onClick={() => navigate(-1)} style={{ background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
          🔙 Go Back
        </button>
      </div>

      <div style={{ width: '100%', height: '450px', backgroundImage: `url(${bannerUrl})`, backgroundSize: 'cover', backgroundPosition: 'center top', position: 'relative' }}>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '100%', background: 'linear-gradient(to top, #0e1015 0%, transparent 100%)' }}></div>
      </div>

      <div style={{ maxWidth: '1000px', margin: '-120px auto 0', padding: '0 20px', position: 'relative', display: 'flex', gap: '40px' }}>
        <div style={{ width: '250px', flexShrink: 0 }}>
          {coverUrl ? (
             <img src={coverUrl} alt={game.name} style={{ width: '100%', borderRadius: '8px', boxShadow: '0 8px 16px rgba(0,0,0,0.6)', border: '1px solid #2c323d' }} />
          ) : (
             <div style={{ width: '100%', height: '350px', backgroundColor: '#181b22', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #2c323d', borderRadius: '8px' }}>No Image</div>
          )}

          <button
            onClick={() => setIsModalOpen(true)}
            style={{ width: '100%', marginTop: '20px', padding: '12px', backgroundColor: '#db2756', color: 'white', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', transition: 'background-color 0.2s' }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#e03a66'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#db2756'}
          >
            Log or Review
          </button>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
            <a href={playLink} target="_blank" rel="noopener noreferrer" style={{ display: 'block', width: '100%', padding: '12px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px', fontSize: '1rem', textAlign: 'center', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'none', boxSizing: 'border-box' }} onMouseOver={(e) => e.target.style.backgroundColor = '#2563eb'} onMouseOut={(e) => e.target.style.backgroundColor = '#3b82f6'}>
              🎮 Play / Find Game ↗
            </a>

            <a href={visitLink} target="_blank" rel="noopener noreferrer" style={{ display: 'block', width: '100%', padding: '12px', backgroundColor: '#e53e3e', color: 'white', border: 'none', borderRadius: '4px', fontSize: '1rem', textAlign: 'center', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'none', boxSizing: 'border-box' }} onMouseOver={(e) => e.target.style.backgroundColor = '#c53030'} onMouseOut={(e) => e.target.style.backgroundColor = '#e53e3e'}>
              📺 Watch Gameplay ↗
            </a>
          </div>

          <div style={{ marginTop: '20px', backgroundColor: '#181b22', padding: '15px', borderRadius: '8px', border: '1px solid #2c323d', textAlign: 'center' }}>
            <div style={{ fontSize: '0.9rem', color: '#888' }}>Average Rating</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{formattedRating}</div>
            <div style={{ color: '#db2756', fontSize: '1.2rem' }}>⭐⭐⭐⭐⭐</div>
          </div>
        </div>

        <div style={{ marginTop: '120px' }}>
          <h1 style={{ fontSize: '3.5rem', margin: '0 0 10px 0', fontWeight: '800' }}>{game.name}</h1>
          <div style={{ color: '#888', marginBottom: '25px', fontSize: '1.1rem' }}>
            Released in <span style={{ color: '#fff' }}>{releaseYear}</span> • Developed by <span style={{ color: '#fff' }}>{developer}</span>
          </div>
          <p style={{ lineHeight: '1.7', fontSize: '1.1rem', color: '#ccc' }}>
            {game.summary ? game.summary : "No description available for this title."}
          </p>
        </div>
      </div>

      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.85)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: '#181b22', width: '100%', maxWidth: '500px', borderRadius: '8px', border: '1px solid #2c323d', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '20px', borderBottom: '1px solid #2c323d', backgroundColor: '#12141a' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>I played <strong>{game.name}</strong></h3>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            </div>
            <div style={{ padding: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px', color: '#aaa', fontSize: '0.9rem' }}>Status</label>
              <select style={inputStyle}>
                <option value="played">Played</option>
                <option value="playing">Playing</option>
                <option value="backlog">Backlog</option>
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
              <textarea placeholder="What did you think of the game?" style={{ ...inputStyle, height: '100px', resize: 'vertical' }} />
              <button onClick={() => { alert("Database connection coming soon!"); setIsModalOpen(false); }} style={{ width: '100%', padding: '12px', backgroundColor: '#db2756', color: 'white', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }}>
                Save to Database
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GameDetails;