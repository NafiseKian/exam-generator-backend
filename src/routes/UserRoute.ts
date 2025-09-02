import { Router } from 'express';
import { Container } from 'typedi';
import { UserController } from '../controllers/UserController';

const router = Router();
const userController = Container.get(UserController);

// Get all users
router.get('/', (req, res, next) => userController.getAllUsers(req, res, next));

// Get user by ID
router.get('/:id', (req, res, next) => userController.getUserById(req, res, next));

// Create new user
router.post('/', (req, res, next) => userController.createUser(req, res, next));

// Update user by ID
router.put('/:id', (req, res, next) => userController.updateUser(req, res, next));

// Delete user by ID
router.delete('/:id', (req, res, next) => userController.deleteUser(req, res, next));

export default router;
