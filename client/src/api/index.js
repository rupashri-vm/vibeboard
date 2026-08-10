import axios from 'axios';

const BASE = 'http://localhost:5000/api';

export const fetchSongMood = (song, artist) =>
  axios.get(`${BASE}/song?song=${encodeURIComponent(song)}&artist=${encodeURIComponent(artist)}`);

export const saveBoard = (data) =>
  axios.post(`${BASE}/boards`, data);

export const getBoards = () =>
  axios.get(`${BASE}/boards`);

export const deleteBoard = (id) =>
  axios.delete(`${BASE}/boards/${id}`);