import { useEffect, useState } from 'react';
import { getBoards, deleteBoard } from '../api';
import './Saved.css';

export default function Saved() {
  const [boards, setBoards] = useState([]);

  useEffect(() => {
    getBoards().then(res => setBoards(res.data));
  }, []);

  const handleDelete = async (id) => {
    await deleteBoard(id);
    setBoards(boards.filter(b => b._id !== id));
  };

  return (
    <div className="saved-page">
      <h1>Saved Vibes</h1>
      {boards.length === 0 && <p className="empty">no saved boards yet.</p>}
      <div className="boards-list">
        {boards.map(board => (
          <div key={board._id} className="saved-card">
            <div className="saved-card-header">
              <div>
                <h3>{board.song}</h3>
                <p>by {board.artist} · <span>{board.mood}</span></p>
              </div>
              <div className="mini-palette">
                {board.colors.map((c, i) => (
                  <div key={i} className="mini-swatch" style={{ background: c }} />
                ))}
              </div>
            </div>
            <div className="mini-grid">
              {board.images.slice(0, 3).map((img, i) => (
                <img key={i} src={img.url} alt={img.alt} />
              ))}
            </div>
            <button onClick={() => handleDelete(board._id)}>delete ✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}