import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation(); // 🌟 Lets us know if we are on games or movies
    const [searchInput, setSearchInput] = useState('');
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchInput.trim() === '') return;

        // 🌟 Smart Search: If on the movies page, search movies. Else, search games.
        if (location.pathname.startsWith('/movies')) {
            navigate(`/movies?q=${encodeURIComponent(searchInput)}`);
        } else {
            navigate(`/search?q=${encodeURIComponent(searchInput)}`);
        }
        setSearchInput(''); // Clear the input after hitting enter
    };

    return (
        <nav style={{ backgroundColor: '#181b22', borderBottom: '1px solid #2c323d', padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

            {/* 1. Sleek Text Logo */}
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: 'white', fontSize: '1.4rem', fontWeight: '800', letterSpacing: '-0.5px' }}>GameLog</span>
                <span style={{ color: '#555', fontSize: '1.2rem', fontWeight: '300' }}>|</span>
                <span style={{ color: '#fbbf24', fontSize: '1.4rem', fontWeight: '800', letterSpacing: '-0.5px' }}>MovieLog</span>
            </Link>

            {/* 2. Right Side Links & Search Bar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>

                {!user && (
                    <>
                        <Link to="/login" style={{ color: '#ccc', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500' }}>Log In</Link>
                        <Link to="/register" style={{ color: '#ccc', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500' }}>Register</Link>
                    </>
                )}

                <Link to="/search" style={{ color: '#ccc', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500' }}>Games</Link>
                <Link to="/movies" style={{ color: '#ccc', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500' }}>Movies</Link>

                {/* 3. 🌟 The Real Unified Search Form */}
                <form onSubmit={handleSearchSubmit}>
                    <input
                        type="text"
                        placeholder={location.pathname.startsWith('/movies') ? "Search movies..." : "Search games..."}
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        style={{
                            backgroundColor: '#12141a', border: '1px solid #2c323d', padding: '8px 15px',
                            borderRadius: '4px', color: 'white', width: '220px', fontSize: '0.9rem', outline: 'none'
                        }}
                    />
                </form>

                {user && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginLeft: '10px' }}>
                        <Link to="/profile" style={{ color: 'white', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 'bold' }}>{user.username}</Link>
                        <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#db2756', cursor: 'pointer', fontSize: '0.95rem' }}>Log Out</button>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;