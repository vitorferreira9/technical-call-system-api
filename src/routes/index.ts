import { Router } from 'express';
import { testRoutes } from '@/routes/testRoutes';
import { userRoutes } from '@/routes/userRoutes';
import { authRoutes } from '@/routes/authRoutes';
import { chamadoRoutes } from '@/routes/chamadoRoutes';
import { configRoutes } from '@/routes/configRoutes';

const router = Router();

// Registrar todas as rotas
router.use('/', testRoutes);
router.use('/', authRoutes);
router.use('/', userRoutes);
router.use('/', chamadoRoutes);
router.use('/', configRoutes);

export { router as routes };
