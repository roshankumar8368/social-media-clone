import React from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user')) || { username: 'Guest' };

    return (
        <div style={{ backgroundColor: '#12141a', minHeight: '100vh', color: 'white', padding: '60px 20px' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>

                {/* Profile Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '30px', marginBottom: '40px', backgroundColor: '#1f2937', padding: '40px', borderRadius: '15px', border: '1px solid #374151' }}>
                    <div style={{ width: '120px', height: '120px', borderRadius: '50%', backgroundColor: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 'bold' }}>
                        {user.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', margin: '0 0 5px 0' }}>{user.username}</h1>
                        <p style={{ color: '#9ca3af', fontSize: '1.1rem', margin: 0 }}>Final Year BCA Student @ Jagannath University</p>
                    </div>
                </div>

                {/* Info Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>

                    {/* Academic Section */}
                    <div style={{ backgroundColor: '#181b22', padding: '25px', borderRadius: '12px', border: '1px solid #2c323d' }}>
                        <h3 style={{ color: '#3b82f6', marginTop: 0 }}>🎓 Academic Profile</h3>
                        <p><strong>Specialization:</strong> Cloud Computing</p>
                        <p><strong>Skills:</strong> Java Backend, MERN Stack, AWS/Azure</p>
                        <p><strong>Status:</strong> Seeking Developer Internships</p>
                    </div>

                    {/* Stats Section */}
                    <div style={{ backgroundColor: '#181b22', padding: '25px', borderRadius: '12px', border: '1px solid #2c323d' }}>
                        <h3 style={{ color: '#db2756', marginTop: 0 }}>📊 Collection Stats</h3>
                        <p>🎮 <strong>Games Logged:</strong> 12</p>
                        <p>🍿 <strong>Movies Watched:</strong> 8</p>
                        <p>⭐ <strong>Average Rating:</strong> 4.5/5</p>
                    </div>

                </div>

                <button
                    onClick={() => navigate('/')}
                    style={{ marginTop: '40px', padding: '12px 25px', backgroundColor: 'transparent', color: '#9ca3af', border: '1px solid #374151', borderRadius: '6px', cursor: 'pointer' }}
                >
                    ← Back to Dashboard
                </button>
            </div>
        </div>
    );
};

export default Profile;