import { Router } from 'express';
import { Container } from 'typedi';
import { ExamController } from '../controllers/ExamController';
import { authenticateToken } from '../middlewares/authenticateToken';

const router = Router();
const examController = Container.get(ExamController);

// Get all exams
router.get('/', authenticateToken,examController.getAllExams);

// Get exam by ID
router.get('/:id', authenticateToken, examController.getExamById);

// Create new exam
router.post('/', authenticateToken, examController.createExam);

// Update exam by ID
router.put('/:id', authenticateToken, examController.updateExam);

// Delete exam by ID
router.delete('/:id', authenticateToken, examController.deleteExam);

router.post('/generate', authenticateToken, examController.generateExam);

router.post('/generateYKS',authenticateToken,  examController.generateYGSexams);

// GET exams by title id 
router.get('/title/:titleid',authenticateToken, examController.getExamsByTitleId);

router.post('/evaluateYKS', authenticateToken, examController.evaluateYksExam);

// Route for evaluating an exam
router.post('/evaluate', authenticateToken, examController.evaluateExam);



router.put('/edit/:id' ,authenticateToken, examController.editExamById);


export default router;
