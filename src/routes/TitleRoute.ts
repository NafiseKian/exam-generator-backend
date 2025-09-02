import { Router } from 'express';
import { Container } from 'typedi';
import { TitleController } from '../controllers/TitleController';
import { authenticateToken } from '../middlewares/authenticateToken';

const router = Router();
const titleController = Container.get(TitleController);

// Get all titles
router.get('/',authenticateToken, titleController.getAllTitles);

// Get title by ID
router.get('/:id', authenticateToken,titleController.getTitleById);

// Create new title
router.post('/', authenticateToken ,titleController.createTitle);

// Update title by ID
router.put('/:id', authenticateToken,titleController.updateTitle);

// Delete title by ID
router.delete('/:id',authenticateToken, titleController.deleteTitle);

export default router;
