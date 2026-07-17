import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import GameDetails from './pages/GameDetails';
import GameSearch from './components/GameSearch';
import MovieSearch from './pages/MovieSearch';
import MovieDetails from './pages/MovieDetails';
import Profile from './pages/Profile';
import StaticPage from './pages/StaticPage'; // 🌟 Added the StaticPage import!
import './index.css';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#111827' }}>

        <Navbar />

        <div style={{ width: '100%', flex: 1, padding: '20px' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/game/:id" element={<GameDetails />} />
            <Route path="/search" element={<GameSearch />} />
            <Route path="/movies" element={<MovieSearch />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/profile" element={<Profile />} />

            {/* 🌟 New Footer Routes connected here! */}
            <Route path="/about" element={<StaticPage title="About Us" />} />
            <Route path="/contact" element={<StaticPage title="Contact Us" />} />
            <Route path="/backers" element={<StaticPage title="Our Backers" />} />
            <Route path="/roadmap" element={<StaticPage title="Project Roadmap" />} />
            <Route path="/terms" element={<StaticPage title="Terms of Service" />} />
            <Route path="/privacy" element={<StaticPage title="Privacy Policy" />} />
          </Routes>
        </div>

        <Footer />

      </div>
    </Router>
  );
}

export default App;