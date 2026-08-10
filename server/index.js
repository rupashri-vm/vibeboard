import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import songRoutes from './routes/song.js';
import boardRoutes from './routes/boards.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/song', songRoutes);
app.use('/api/boards', boardRoutes);

mongoose.connect('mongodb+srv://rupashri:dbpass12@cluster0.locvoxc.mongodb.net/vibeboard?appName=Cluster0')
  .then(() => {
    app.listen(process.env.PORT || 5000, () => {
      console.log('Server running on port 5000');
      console.log('MongoDB connected ✅');
    });
  })
  .catch(err => console.log('MongoDB error:', err));