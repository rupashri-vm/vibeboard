import { useState } from 'react';
import './SearchBar.css';

export default function SearchBar({ onSearch }) {
  const [song, setSong] = useState('');
  const [artist, setArtist] = useState('');

  const handleSubmit = () => {
    if (song.trim()) onSearch(song, artist);
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="song name..."
        value={song}
        onChange={e => setSong(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSubmit()}
      />
      <input
        type="text"
        placeholder="artist (optional)"
        value={artist}
        onChange={e => setArtist(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSubmit()}
      />
      <button onClick={handleSubmit}>generate vibe →</button>
    </div>
  );
}