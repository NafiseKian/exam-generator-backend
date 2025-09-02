import { Router } from 'express';
import { Container } from 'typedi';
import { AdminExamsController } from '../controllers/AdminExamController';
import { authenticateToken } from '../middlewares/authenticateToken';

const router = Router();
const adminExamsController = Container.get(AdminExamsController);

// Get all admin-exam records
router.get('/', authenticateToken, adminExamsController.getAllAdminExams.bind(adminExamsController));

// Get admin-exam record by IDs
router.get('/:adminid/:examid', authenticateToken, adminExamsController.getAdminExamById.bind(adminExamsController));

// Create a new admin-exam record
router.post('/', authenticateToken, adminExamsController.createAdminExam.bind(adminExamsController));

// Delete an admin-exam record by IDs
router.delete('/:adminid/:examid', authenticateToken, adminExamsController.deleteAdminExam.bind(adminExamsController));

export default router;
