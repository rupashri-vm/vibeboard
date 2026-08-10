import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import MoodBoard from '../components/MoodBoard';
import Loader from '../components/Loader';
import { fetchSongMood, saveBoard } from '../api';
import './Home.css';

export default function Home() {
  const [boardData, setBoardData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSearch = async (song, artist) => {
    setLoading(true);
    setBoardData(null);
    setSaved(false);
    try {
      const res = await fetchSongMood(song, artist);
      setBoardData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!boardData) return;
    try {
      await saveBoard(boardData);
      setSaved(true);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="home">
      <div className="hero">
        <h1>VibeBoard</h1>
        <p className="tagline">search a song. feel the vibe.</p>
      </div>
      <SearchBar onSearch={handleSearch} />
      {loading && <Loader />}
      {saved && <p className="saved-msg">✦ board saved!</p>}
      {boardData && <MoodBoard data={boardData} onSave={handleSave} />}
    </div>
  );
}