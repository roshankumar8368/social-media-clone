import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const GameSearch = () => {
    const [searchParams] = useSearchParams();
    const urlQuery = searchParams.get('q') || '';

    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);

    // 🌟 Added Sorting State
    const [sortOption, setSortOption] = useState('popularity');
    const gamesPerPage = 18;

    const IGDB_CLIENT_ID = 'cb4f3y2izdyeinab82bdvs7ulcodlv';
    // 👇 UPDATED: Using the actual Access Token instead of the Secret Code
    const IGDB_TOKEN = '9ubm9qvgw1zrci0powccrycy3d6vji';

    // 🌟 Reset to page 1 if search OR sort changes
    useEffect(() => {
        setCurrentPage(1);
    }, [urlQuery, sortOption]);

    useEffect(() => {
        const fetchGames = async () => {
            setLoading(true);
            const offset = (currentPage - 1) * gamesPerPage;

            try {
                // 🌟 Smart Sorting Logic for IGDB
                let sortQuery = "sort total_rating_count desc; where cover != null & total_rating_count != null;";
                if (sortOption === 'rating') {
                    // Requires at least 50 reviews so we don't get obscure games with one 10/10 rating
                    sortQuery = "sort rating desc; where cover != null & rating_count > 50;";
                } else if (sortOption === 'newest') {
                    sortQuery = "sort first_release_date desc; where cover != null & first_release_date != null;";
                }

                const queryBody = urlQuery
                    ? `search "${urlQuery}"; fields name, cover.url; limit ${gamesPerPage}; offset ${offset}; where cover != null;`
                    : `fields name, cover.url; limit ${gamesPerPage}; offset ${offset}; ${sortQuery}`;

                const response = await axios({
                    url: '/igdb/games',
                    method: 'POST',
                    headers: { 'Accept': 'application/json', 'Client-ID': IGDB_CLIENT_ID, 'Authorization': `Bearer ${IGDB_TOKEN}` },
                    data: queryBody
                });

                setGames(response.data);
            } catch (error) {
                console.error("Error fetching games:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchGames();
    }, [currentPage, urlQuery, sortOption]); // Added sortOption to dependency array

    return (
        <div style={{ backgroundColor: '#12141a', minHeight: '100vh', padding: '40px 20px', color: 'white' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

                {/* Library Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: '500', margin: 0 }}>
                        {urlQuery ? `Search Results for "${urlQuery}"` : 'Popular Games'}
                    </h2>

                    {/* 🌟 The Clickable Dropdown Menu (Pink) */}
                    {!urlQuery && (
                        <div style={{ color: '#888', fontSize: '0.9rem', display: 'flex', alignItems: 'center' }}>
                            Sort by ▼
                            <select
                                value={sortOption}
                                onChange={(e) => setSortOption(e.target.value)}
                                style={{
                                    backgroundColor: 'transparent', color: '#db2756', border: 'none',
                                    fontWeight: 'bold', fontSize: '0.9rem', cursor: 'pointer', outline: 'none', marginLeft: '5px'
                                }}
                            >
                                <option value="popularity" style={{ color: 'black' }}>Popularity</option>
                                <option value="rating" style={{ color: 'black' }}>Highest Rated</option>
                                <option value="newest" style={{ color: 'black' }}>Newest Releases</option>
                            </select>
                        </div>
                    )}
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '100px 0', color: '#888', fontSize: '1.2rem' }}>Loading Games...</div>
                ) : (
                    <>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '15px', marginBottom: '40px' }}>
                            {games.map(game => (
                                <Link to={`/game/${game.id}`} key={game.id} style={{ display: 'block' }}>
                                    <div style={{ borderRadius: '6px', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s ease, box-shadow 0.2s ease', border: '1px solid transparent' }}
                                    onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = '#db2756'; }}
                                    onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'transparent'; }}>
                                        <img src={game.cover.url.replace('t_thumb', 't_cover_big')} alt={game.name} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', display: 'block' }} />
                                    </div>
                                </Link>
                            ))}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                            <button onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} disabled={currentPage === 1} style={{ padding: '8px 15px', backgroundColor: currentPage === 1 ? '#181b22' : '#2c323d', color: currentPage === 1 ? '#555' : '#ccc', border: 'none', borderRadius: '4px', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}>‹ Prev</button>
                            <div style={{ padding: '8px 15px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '4px', fontWeight: 'bold' }}>{currentPage}</div>
                            <button onClick={() => setCurrentPage(prev => prev + 1)} disabled={games.length < gamesPerPage} style={{ padding: '8px 15px', backgroundColor: games.length < gamesPerPage ? '#181b22' : '#2c323d', color: games.length < gamesPerPage ? '#555' : '#ccc', border: 'none', borderRadius: '4px', cursor: games.length < gamesPerPage ? 'not-allowed' : 'pointer' }}>Next ›</button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default GameSearch;