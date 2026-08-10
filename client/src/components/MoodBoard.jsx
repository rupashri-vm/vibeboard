import './MoodBoard.css';

export default function MoodBoard({ data, onSave }) {
  const { song, artist, mood, colors, images } = data;

  return (
    <div className="moodboard">
      <div className="moodboard-header">
        <div className="song-info">
          <h2>{song}</h2>
          <p className="artist">by {artist}</p>
          <p className="mood-tag">mood: <span>{mood}</span></p>
        </div>
        <div className="palette-save">
          <div className="color-palette">
            {colors.map((c, i) => (
              <div
                key={i}
                className="swatch"
                style={{ backgroundColor: c }}
                title={c}
              />
            ))}
          </div>
          <button onClick={onSave}>save board ✦</button>
        </div>
      </div>

      <div className="image-grid">
        {images.map((img, i) => (
          <div key={i} className="image-card">
            <img src={img.url} alt={img.alt} />
            <p className="credit">↳ {img.photographer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}