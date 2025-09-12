import { Router } from 'express';
import { TestController } from '@/controllers/testController';

const router = Router();

/**
 * @swagger
 * /test:
 *   get:
 *     summary: Teste de conectividade da API
 *     tags: [Sistema]
 *     description: Endpoint para testar se a API está funcionando corretamente
 *     responses:
 *       200:
 *         description: API funcionando corretamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "API funcionando corretamente!"
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: "2024-01-15T10:30:00Z"
 *                 environment:
 *                   type: string
 *                   example: "development"
 */
router.get('/test', TestController.getTest);

/**
 * @swagger
 * /ok:
 *   get:
 *     summary: Verificação rápida de status
 *     tags: [Sistema]
 *     description: Endpoint simples para verificação rápida se a API está online
 *     responses:
 *       200:
 *         description: API está online
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "OK"
 */
router.get('/ok', TestController.getOk);

export { router as testRoutes };
