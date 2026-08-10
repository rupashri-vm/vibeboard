import express from 'express';
import { saveBoard, getBoards, deleteBoard } from '../controllers/boardController.js';

const router = express.Router();
router.post('/', saveBoard);
router.get('/', getBoards);
router.delete('/:id', deleteBoard);

export default router;