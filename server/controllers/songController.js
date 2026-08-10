import axios from 'axios';
import { getMoodFromTags } from '../utils/moodMapper.js';

export const getSongMood = async (req, res) => {
  const { song, artist } = req.query;
  if (!song) return res.status(400).json({ error: 'Song name is required' });

  try {
    // 1. Search for track
    const searchRes = await axios.get('https://ws.audioscrobbler.com/2.0/', {
      params: {
        method: 'track.search',
        api_key: process.env.LASTFM_API_KEY,
        track: song,
        limit: 1,
        format: 'json'
      }
    });

    const trackMatches = searchRes.data.results?.trackmatches?.track;
    const track = Array.isArray(trackMatches) ? trackMatches[0] : trackMatches;
    if (!track) return res.status(404).json({ error: 'Song not found' });

    // 2. Try track tags first
    const tagsRes = await axios.get('https://ws.audioscrobbler.com/2.0/', {
      params: {
        method: 'track.getTopTags',
        api_key: process.env.LASTFM_API_KEY,
        track: track.name,
        artist: track.artist,
        format: 'json'
      }
    });

    let tags = tagsRes.data.toptags?.tag?.map(t => t.name) || [];
    console.log('TRACK TAGS:', tags);

    // 3. If no track tags, fall back to artist tags
    if (tags.length === 0) {
      const artistTagsRes = await axios.get('https://ws.audioscrobbler.com/2.0/', {
        params: {
          method: 'artist.getTopTags',
          api_key: process.env.LASTFM_API_KEY,
          artist: track.artist,
          format: 'json'
        }
      });
      tags = artistTagsRes.data.toptags?.tag?.map(t => t.name) || [];
      console.log('ARTIST TAGS:', tags);
    }

    const moodData = getMoodFromTags(tags);

    // 4. Get images from Unsplash
    const unsplashRes = await axios.get('https://api.unsplash.com/search/photos', {
      params: {
        query: moodData.keywords,
        per_page: 12,
        orientation: 'squarish'
      },
      headers: { Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}` }
    });

    const images = unsplashRes.data.results.map(img => ({
      url: img.urls.regular,
      alt: img.alt_description || 'mood image',
      photographer: img.user.name
    }));

    res.json({
      song: track.name,
      artist: track.artist,
      mood: moodData.mood,
      colors: moodData.colors,
      keywords: moodData.keywords,
      images
    });

  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: err.response?.data || err.message });
  }
};