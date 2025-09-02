import { Router } from 'express';
import { Container } from 'typedi';
import { AdminUsuageController } from '../controllers/AdminUsuageController';
import { authenticateToken } from '../middlewares/authenticateToken';

const router = Router();
const adminUsuageController = Container.get(AdminUsuageController);

// Get all admin-usage records
router.get('/', authenticateToken, adminUsuageController.getAllAdminUsuage.bind(adminUsuageController));

// Delete admin-usage record by IDs
router.delete('/:adminid/:examid', authenticateToken, adminUsuageController.deleteAdminUsuage.bind(adminUsuageController));

export default router;
