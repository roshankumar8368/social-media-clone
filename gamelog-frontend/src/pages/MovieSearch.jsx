import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const MovieSearch = () => {
    const [searchParams] = useSearchParams();
    const urlQuery = searchParams.get('q') || '';

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);

    // 🌟 Sorting State
    const [sortOption, setSortOption] = useState('popularity');

    const OMDB_KEY = '72668c1c';

    // ==========================================
    // 🌟 A ROBUST, REUSABLE LOCAL FALLBACK IMAGE
    // Assumes you have an asset at: /public/images/no-poster.png
    // ==========================================
    const fallbackPosterUrl = '/images/no-poster.png';

    useEffect(() => {
        setCurrentPage(1);
    }, [urlQuery]);

    useEffect(() => {
        const fetchMovies = async () => {
            setLoading(true);
            const queryToUse = urlQuery.trim() !== '' ? urlQuery : '2026';

            try {
                const response = await axios.get(`https://www.omdbapi.com/?s=${queryToUse}&type=movie&page=${currentPage}&apikey=${OMDB_KEY}`);

                if (response.data.Response === "True") {
                    setMovies(response.data.Search);
                    setTotalResults(parseInt(response.data.totalResults, 10));
                } else {
                    setMovies([]);
                    setTotalResults(0);
                }
            } catch (error) {
                console.error("Error fetching movies:", error);
                setMovies([]);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, [currentPage, urlQuery]);

    // 🌟 Local Sorting Logic for OMDb
    const sortedMovies = [...movies].sort((a, b) => {
        if (sortOption === 'year') {
            return parseInt(b.Year) - parseInt(a.Year); // Newest first
        }
        if (sortOption === 'title') {
            return a.Title.localeCompare(b.Title); // A-Z
        }
        return 0; // Default popularity order from API
    });

    const totalPages = Math.ceil(totalResults / 10);

    return (
        <div style={{ backgroundColor: '#12141a', minHeight: '100vh', padding: '40px 20px', color: 'white' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

                {/* Library Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '1.8rem', fontWeight: '500', margin: 0 }}>
                        {urlQuery ? `Search Results for "${urlQuery}"` : 'Popular Recent Movies'}
                    </h2>

                    {/* 🌟 The Clickable Dropdown Menu (Yellow) */}
                    {!urlQuery && (
                        <div style={{ color: '#888', fontSize: '0.9rem', display: 'flex', alignItems: 'center' }}>
                            Sort by ▼
                            <select
                                value={sortOption}
                                onChange={(e) => setSortOption(e.target.value)}
                                style={{
                                    backgroundColor: 'transparent', color: '#fbbf24', border: 'none',
                                    fontWeight: 'bold', fontSize: '0.9rem', cursor: 'pointer', outline: 'none', marginLeft: '5px'
                                }}
                            >
                                <option value="popularity" style={{ color: 'black' }}>Popularity</option>
                                <option value="year" style={{ color: 'black' }}>Newest Year</option>
                                <option value="title" style={{ color: 'black' }}>Title (A-Z)</option>
                            </select>
                        </div>
                    )}
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '100px 0', color: '#888', fontSize: '1.2rem' }}>Loading Movies...</div>
                ) : movies.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '100px 0', color: '#888', fontSize: '1.2rem' }}>No movies found. Try another search!</div>
                ) : (
                    <>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '15px', marginBottom: '40px' }}>
                            {/* Render 'sortedMovies' instead of 'movies' */}
                            {sortedMovies.map(movie => (
                                <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID} style={{ display: 'block' }}>
                                    <div style={{ borderRadius: '6px', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s ease, box-shadow 0.2s ease', border: '1px solid transparent' }}
                                    onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = '#fbbf24'; }}
                                    onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'transparent'; }}>
                                        <img
                                            // ===================================================
                                            // 🌟 IMPROVED: RELIES ON LOCAL PROJECT FILE
                                            // ===================================================
                                            src={movie.Poster !== "N/A" ? movie.Poster : fallbackPosterUrl}
                                            alt={movie.Title} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', display: 'block' }}
                                            onError={(e) => { e.target.onerror = null; e.target.src = fallbackPosterUrl; }}
                                        />
                                    </div>
                                </Link>
                            ))}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                            <button onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} disabled={currentPage === 1} style={{ padding: '8px 15px', backgroundColor: currentPage === 1 ? '#181b22' : '#2c323d', color: currentPage === 1 ? '#555' : '#ccc', border: 'none', borderRadius: '4px', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}>‹ Prev</button>
                            <div style={{ padding: '8px 15px', backgroundColor: '#fbbf24', color: '#12141a', borderRadius: '4px', fontWeight: 'bold' }}>{currentPage}</div>
                            <button onClick={() => setCurrentPage(prev => prev + 1)} disabled={currentPage >= totalResults / 10} style={{ padding: '8px 15px', backgroundColor: currentPage >= totalResults / 10 ? '#181b22' : '#2c323d', color: currentPage >= totalResults / 10 ? '#555' : '#ccc', border: 'none', borderRadius: '4px', cursor: currentPage >= totalResults / 10 ? 'not-allowed' : 'pointer' }}>Next ›</button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default MovieSearch;