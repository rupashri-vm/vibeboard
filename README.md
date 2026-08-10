# VibeBoard 🎵

A mood board generator that reads a song's emotional fingerprint and creates a visual aesthetic from it.

## What it does
Search any song → VibeBoard detects its mood using Last.fm tags → generates a matching color palette + pulls 9 curated images from Unsplash → renders a beautiful mood board you can save and revisit.

## Tech Stack
- **Frontend:** React (Vite), React Router, Axios, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas + Mongoose
- **APIs:** Last.fm API (mood/tag detection), Unsplash API (images)

## Features
- 🎵 Song mood detection via Last.fm tags
- 🎨 Dynamic color palette generation based on mood
- 🖼️ 9-image mood board pulled from Unsplash
- 💾 Save boards persistently to MongoDB
- 🗑️ Delete saved boards
- 7 mood categories: happy, sad, energetic, chill, dark, romantic, nostalgic

## How to run locally

### Prerequisites
- Node.js v20+
- MongoDB Atlas account
- Last.fm API key
- Unsplash Access key

### Backend
cd server
npm install
node --env-file=.env index.js

### Frontend
cd client
npm install
npm run dev

### Environment Variables
Create a `.env` file in the server folder:
MONGO_URI=your_mongodb_uri
LASTFM_API_KEY=your_lastfm_key
UNSPLASH_ACCESS_KEY=your_unsplash_key
PORT=5000

## Project Structure
vibeboard/
├── client/          # React + Vite frontend
│   └── src/
│       ├── components/   # SearchBar, MoodBoard, Loader
│       ├── pages/        # Home, Saved
│       └── api/          # Axios calls
└── server/          # Express backend
    ├── controllers/  # songController, boardController
    ├── models/       # Board schema
    ├── routes/       # /api/song, /api/boards
    └── utils/        # moodMapper (tag → mood logic)