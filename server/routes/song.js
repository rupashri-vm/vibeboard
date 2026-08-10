import express from 'express';
import { getSongMood } from '../controllers/songController.js';

const router = express.Router();
router.get('/', getSongMood);

export default router;