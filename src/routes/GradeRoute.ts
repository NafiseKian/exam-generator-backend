import { Router } from 'express';
import { Container } from 'typedi';
import { GradeController } from '../controllers/GradeController';
import { authenticateToken } from '../middlewares/authenticateToken';

const router = Router();
const gradeController = Container.get(GradeController);

// Get all grades
router.get('/', authenticateToken,gradeController.getAllGrades);

// Get grade by ID
router.get('/:id', authenticateToken, gradeController.getGradeById);

// Create new grade
router.post('/', authenticateToken,gradeController.createGrade);

// Update grade by ID
router.put('/:id', authenticateToken, gradeController.updateGrade);

// Delete grade by ID
router.delete('/:id', authenticateToken,gradeController.deleteGrade);

// Route to get grades by user and title ID
router.get('/title/:titleId',authenticateToken, gradeController.getGradesByUserAndTitle.bind(gradeController));

export default router;
