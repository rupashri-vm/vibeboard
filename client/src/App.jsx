import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Saved from './pages/Saved';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Generate</Link>
        <Link to="/saved">Saved Vibes</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/saved" element={<Saved />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;