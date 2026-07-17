import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const linkStyle = { color: '#9ca3af', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' };

    return (
        <footer style={{ backgroundColor: '#181b22', borderTop: '1px solid #2c323d', padding: '30px 40px', marginTop: 'auto' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>

                <div>
                    <div style={{ display: 'flex', gap: '15px', marginBottom: '10px' }}>
                        {/* 🌟 These now point to real URL paths! */}
                        <Link to="/about" style={linkStyle}>About</Link>
                        <Link to="/contact" style={linkStyle}>Contact</Link>
                        <Link to="/backers" style={linkStyle}>Backers</Link>
                        <Link to="/roadmap" style={linkStyle}>Roadmap</Link>
                        <Link to="/terms" style={linkStyle}>Terms</Link>
                        <Link to="/privacy" style={linkStyle}>Privacy</Link>
                    </div>
                    <div style={{ color: '#6b7280', fontSize: '0.85rem' }}>
                        © Backloggd LLC • v1.16.5 • Powered by <strong style={{ color: '#9ca3af' }}>IGDB</strong> & <strong style={{ color: '#9ca3af' }}>OMDb</strong>
                    </div>
                </div>

                {/* Social Icons Placeholder */}
                <div style={{ display: 'flex', gap: '15px', color: '#6b7280', fontSize: '1.2rem' }}>
                    <span style={{ cursor: 'pointer' }}>🐦</span>
                    <span style={{ cursor: 'pointer' }}>🦋</span>
                    <span style={{ cursor: 'pointer' }}>👾</span>
                    <span style={{ cursor: 'pointer' }}>☕</span>
                </div>

            </div>
        </footer>
    );
};

export default Footer;