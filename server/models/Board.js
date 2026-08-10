import mongoose from 'mongoose';

const boardSchema = new mongoose.Schema({
  song: String,
  artist: String,
  mood: String,
  colors: [String],
  images: [{ url: String, alt: String, photographer: String }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Board', boardSchema);