import React from 'react';

const StaticPage = ({ title }) => {

    const renderContent = () => {
        switch (title) {
            case "About Us":
                return (
                    <div style={{ textAlign: 'left', color: '#e5e7eb', lineHeight: '1.8' }}>
                        <h3 style={{ color: 'white', fontSize: '1.6rem', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span>🚀</span> Our Mission
                        </h3>
                        <p style={{ marginBottom: '25px', fontSize: '1.05rem', color: '#d1d5db' }}>
                            We believe that tracking your digital entertainment shouldn't feel like navigating a spreadsheet. Whether you are hunting for your next 100-hour RPG, or trying to log that incredible sci-fi thriller you watched last weekend, <strong>GameLog | MovieLog</strong> was built to be your ultimate, unified digital backlog.
                        </p>

                        <h3 style={{ color: 'white', fontSize: '1.6rem', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span>⚙️</span> The Architecture
                        </h3>
                        <p style={{ marginBottom: '25px', fontSize: '1.05rem', color: '#d1d5db' }}>
                            This platform is engineered as a decoupled, modern full-stack application. The dynamic React frontend interfaces with industry-standard databases (IGDB and OMDb) to deliver real-time metadata, high-resolution artwork, and critical reception scores in milliseconds.
                        </p>

                        <div style={{ backgroundColor: '#181b22', padding: '25px', borderRadius: '8px', borderLeft: '4px solid #db2756', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.2)' }}>
                            <strong style={{ color: '#db2756', fontSize: '1.1rem', letterSpacing: '1px', textTransform: 'uppercase' }}>The Engineering Vision</strong><br />
                            <p style={{ margin: '10px 0 0 0', color: '#9ca3af', fontSize: '0.95rem' }}>
                                Designed from the ground up for scalability, this project demonstrates a complete software lifecycle. The current transition involves shifting local state management to a robust <strong>Java Spring Boot REST API</strong>, utilizing BCrypt password encryption, and preparing the infrastructure for containerized cloud deployment.
                            </p>
                        </div>
                    </div>
                );

            case "Contact Us":
                return (
                    <div style={{ textAlign: 'left' }}>
                        <p style={{ color: '#d1d5db', marginBottom: '30px', fontSize: '1.1rem' }}>
                            Have a feature request, found a bug, or just want to talk about your favorite game? Drop a message below and the development team will get back to you.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '25px' }}>
                            <div style={{ backgroundColor: '#181b22', padding: '20px', borderRadius: '8px', border: '1px solid #2c323d' }}>
                                <h4 style={{ color: 'white', margin: '0 0 15px 0' }}>Send a Message</h4>
                                <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }} onSubmit={(e) => { e.preventDefault(); alert("Message system linking to backend soon!"); }}>
                                    <div style={{ display: 'flex', gap: '15px' }}>
                                        <input type="text" placeholder="Your Name" style={{ ...inputStyle, flex: 1 }} required />
                                        <input type="email" placeholder="Your Email" style={{ ...inputStyle, flex: 1 }} required />
                                    </div>
                                    <select style={inputStyle}>
                                        <option value="bug">Report a Bug</option>
                                        <option value="feature">Feature Request</option>
                                        <option value="feedback">General Feedback</option>
                                    </select>
                                    <textarea placeholder="Tell us more details..." rows="5" style={{ ...inputStyle, resize: 'vertical' }} required></textarea>
                                    <button style={{ backgroundColor: '#db2756', color: 'white', border: 'none', padding: '14px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem', transition: 'background-color 0.2s' }} onMouseOver={(e) => e.target.style.backgroundColor = '#e03a66'} onMouseOut={(e) => e.target.style.backgroundColor = '#db2756'}>
                                        Submit Ticket ↗
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                );

            case "Project Roadmap":
                return (
                    <div style={{ textAlign: 'left', color: '#e5e7eb' }}>
                        <p style={{ marginBottom: '30px', fontSize: '1.1rem', color: '#d1d5db' }}>
                            Software is never finished, only iterated upon. Here is the technical pipeline detailing the evolution of the GameLog platform.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative' }}>
                            {/* Vertical Line */}
                            <div style={{ position: 'absolute', left: '20px', top: '20px', bottom: '20px', width: '2px', backgroundColor: '#2c323d', zIndex: 0 }}></div>

                            <div style={{ ...roadmapCard, position: 'relative', zIndex: 1, marginLeft: '40px' }}>
                                <div style={{ position: 'absolute', left: '-29px', top: '24px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#10b981', border: '4px solid #12141a' }}></div>
                                <div style={roadmapStatusDone}>v1.0 Deployed</div>
                                <h4 style={{ color: 'white', margin: '10px 0 5px 0', fontSize: '1.2rem' }}>Phase 1: Frontend Ecosystem</h4>
                                <p style={{ margin: 0, fontSize: '0.95rem', color: '#9ca3af' }}>Dynamic React component architecture, Axios proxy integration for IGDB/OMDb, stateful search, and responsive grid layouts.</p>
                            </div>

                            <div style={{ ...roadmapCard, position: 'relative', zIndex: 1, marginLeft: '40px', border: '1px solid #3b82f6' }}>
                                <div style={{ position: 'absolute', left: '-29px', top: '24px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#3b82f6', border: '4px solid #12141a' }}></div>
                                <div style={roadmapStatusActive}>Current Focus</div>
                                <h4 style={{ color: 'white', margin: '10px 0 5px 0', fontSize: '1.2rem' }}>Phase 2: Backend & Security</h4>
                                <p style={{ margin: 0, fontSize: '0.95rem', color: '#9ca3af' }}>Implementing a Java Spring Boot REST API. Features include BCrypt password hashing, JPA/Hibernate mapping, MySQL persistence, and an OTP email verification pipeline.</p>
                            </div>

                            <div style={{ ...roadmapCard, position: 'relative', zIndex: 1, marginLeft: '40px' }}>
                                <div style={{ position: 'absolute', left: '-29px', top: '24px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#888', border: '4px solid #12141a' }}></div>
                                <div style={roadmapStatusPending}>Upcoming Pipeline</div>
                                <h4 style={{ color: 'white', margin: '10px 0 5px 0', fontSize: '1.2rem' }}>Phase 3: Cloud Containerization</h4>
                                <p style={{ margin: 0, fontSize: '0.95rem', color: '#9ca3af' }}>Packaging the application into Docker containers for scalable, environment-agnostic deployment on cloud infrastructure, alongside JWT session management.</p>
                            </div>
                        </div>
                    </div>
                );

            case "Our Backers":
                return (
                    <div style={{ color: '#e5e7eb' }}>
                        <p style={{ fontSize: '1.1rem', marginBottom: '40px', color: '#d1d5db' }}>
                            Great software is built on the shoulders of giants. A massive thank you to the open-source communities, API providers, and academic mentors supporting this build.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                            <div style={backerCard}>
                                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>👾</div>
                                <h4 style={{ color: 'white', margin: '0 0 5px 0' }}>IGDB / Twitch</h4>
                                <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Primary Gaming Data Provider & Authentication</p>
                            </div>
                            <div style={backerCard}>
                                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🎬</div>
                                <h4 style={{ color: 'white', margin: '0 0 5px 0' }}>OMDb API</h4>
                                <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Cinematic Metadata & Ratings Database</p>
                            </div>
                            <div style={backerCard}>
                                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🍃</div>
                                <h4 style={{ color: 'white', margin: '0 0 5px 0' }}>Spring Framework</h4>
                                <p style={{ margin: 0, fontSize: '0.85rem', color: '#888' }}>Enterprise-grade Backend Architecture</p>
                            </div>
                        </div>
                    </div>
                );

            case "Terms of Service":
            case "Privacy Policy":
                return (
                    <div style={{ textAlign: 'left', color: '#d1d5db', lineHeight: '1.8', fontSize: '0.95rem' }}>
                        <div style={{ backgroundColor: 'rgba(219, 39, 86, 0.1)', color: '#db2756', padding: '15px', borderRadius: '6px', marginBottom: '30px', border: '1px solid rgba(219, 39, 86, 0.3)' }}>
                            <strong>Notice:</strong> This application is developed as an academic portfolio project and is not intended for commercial production use.
                        </div>

                        <h4 style={{ color: 'white', fontSize: '1.2rem', marginTop: '20px', borderBottom: '1px solid #2c323d', paddingBottom: '10px' }}>1. Data Collection & Security</h4>
                        <p style={{ marginBottom: '20px' }}>
                            GameLog is committed to software engineering best practices. We do not store plaintext passwords. All user credentials are cryptographically hashed using BCrypt before being saved to our MySQL databases. We collect only the minimum required data (email, username) necessary to maintain your personal backlog and execute the OTP verification system.
                        </p>

                        <h4 style={{ color: 'white', fontSize: '1.2rem', marginTop: '20px', borderBottom: '1px solid #2c323d', paddingBottom: '10px' }}>2. API Usage & Intellectual Property</h4>
                        <p style={{ marginBottom: '20px' }}>
                            This platform utilizes public APIs including the Internet Game Database (IGDB) and the Open Movie Database (OMDb). All associated promotional images, box art, synopses, and trademarks belong to their respective publishers and copyright holders. GameLog claims no ownership over third-party media assets.
                        </p>

                        <h4 style={{ color: 'white', fontSize: '1.2rem', marginTop: '20px', borderBottom: '1px solid #2c323d', paddingBottom: '10px' }}>3. Session Management</h4>
                        <p style={{ marginBottom: '20px' }}>
                            Currently, application state and user session identifiers may be stored locally within your browser's `localStorage` or `sessionStorage`. Future updates will migrate this system to secure, HttpOnly JSON Web Tokens (JWT) for enhanced cross-site scripting (XSS) protection.
                        </p>
                    </div>
                );

            default:
                return (
                    <div style={{ padding: '40px 0', color: '#9ca3af' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🚧</div>
                        <h2>Under Construction</h2>
                        <p>The content for {title} is currently being written by the developers.</p>
                    </div>
                );
        }
    };

    return (
        <div style={{ backgroundColor: '#0e1015', minHeight: '100vh', color: 'white', padding: '60px 20px', textAlign: 'center' }}>
            <div style={{ maxWidth: '850px', margin: '0 auto', backgroundColor: '#12141a', padding: '50px', borderRadius: '12px', border: '1px solid #2c323d', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
                <h1 style={{ fontSize: '2.5rem', margin: '0 0 10px 0', color: '#fff', fontWeight: '800' }}>
                    {title}
                </h1>
                <div style={{ width: '60px', height: '4px', backgroundColor: '#db2756', margin: '0 auto 40px auto', borderRadius: '2px' }}></div>

                {renderContent()}

            </div>
        </div>
    );
};

// --- Reusable Styles ---
const inputStyle = {
    padding: '14px', borderRadius: '6px', border: '1px solid #2c323d',
    backgroundColor: '#0e1015', color: 'white', fontSize: '1rem', outline: 'none',
    fontFamily: 'inherit', transition: 'border-color 0.2s'
};

const roadmapCard = {
    backgroundColor: '#181b22', padding: '25px', borderRadius: '8px', border: '1px solid #2c323d',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
};

const roadmapStatusDone = { display: 'inline-block', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '6px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' };
const roadmapStatusActive = { display: 'inline-block', backgroundColor: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', padding: '6px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' };
const roadmapStatusPending = { display: 'inline-block', backgroundColor: 'rgba(136, 136, 136, 0.15)', color: '#a1a1aa', padding: '6px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' };

const backerCard = {
    backgroundColor: '#181b22', padding: '25px 20px', borderRadius: '8px', border: '1px solid #2c323d', textAlign: 'center',
    transition: 'transform 0.2s, box-shadow 0.2s', cursor: 'default'
};

export default StaticPage;