import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // 1. Import Link for navigation

const TrendingGames = () => {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
       const fetchTrending = async () => {
           try {
               const response = await axios({
                   url: '/igdb/games',
                   method: 'POST',
                   headers: {
                       'Accept': 'application/json',
                       'Client-ID': import.meta.env.VITE_IGDB_CLIENT_ID,
                       'Authorization': `Bearer ${import.meta.env.VITE_IGDB_TOKEN}`,
                   },
                   data: "fields name, cover.url, total_rating; sort popularity desc; limit 10;"
               });

               setGames(response.data);
               setLoading(false);
           } catch (error) {
               console.error("Fetch Error:", error);
               setLoading(false);
           }
       };

        fetchTrending();
    }, []);

    if (loading) return <div className="loading-text">📡 Accessing Real-Time Trends...</div>;

    return (
        <div className="trending-container">
            <h2 className="trending-header">
                🔥 Currently Trending in Gaming
            </h2>
            <div className="trending-grid">
                {games.map(game => (
                    /* 2. Wrap the card in a Link */
                    <Link
                        to={`/game/${game.id}`}
                        key={game.id}
                        className="trending-card"
                        style={{ textDecoration: 'none' }}
                    >
                        {game.cover?.url ? (
                            <img
                                src={game.cover.url.replace('t_thumb', 't_cover_big')}
                                alt={game.name}
                                className="trending-cover"
                            />
                        ) : (
                            <div className="trending-cover-placeholder">
                                No Image Available
                            </div>
                        )}
                        <div className="trending-card-info">
                            <h3 className="trending-title" title={game.name}>{game.name}</h3>
                            {game.total_rating && (
                                <p className="trending-rating">Rating: {Math.round(game.total_rating)}%</p>
                            )}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default TrendingGames;