import { Router } from 'express';
import userRoutes from './UserRoute';
import titleRoutes from './TitleRoute';
import examRoutes from './ExamRoute';
import gradeRoutes from './GradeRoute';
import { AuthRoute } from './AuthRoute';

const router = Router();
const authRoute = new AuthRoute();

// User routes
router.use('/users', userRoutes);

// Title routes
router.use('/titles', titleRoutes);

// Exam routes
router.use('/exams', examRoutes);

// Grade routes
router.use('/grades', gradeRoutes);

router.use('/auth' , authRoute.router);

export default router;
