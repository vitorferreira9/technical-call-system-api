import { Router } from 'express';
import { ConfigController } from '@/controllers/configController';
import { authMiddleware } from '@/middlewares/auth';
import { requireAdmin } from '@/middlewares/roles';

const router = Router();

/**
 * @swagger
 * /config/setores:
 *   get:
 *     summary: Lista setores disponíveis (APENAS ADMIN)
 *     tags: [Configurações]
 *     description: Retorna a lista de setores/departamentos disponíveis no sistema
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de setores obtida com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         type: string
 *                       example: ["TI", "Vendas", "Finanças"]
 *       403:
 *         description: Acesso negado - apenas admins
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/config/setores', authMiddleware, requireAdmin, ConfigController.getSetores);

/**
 * @swagger
 * /config/categorias:
 *   get:
 *     summary: Lista categorias de chamados (APENAS ADMIN)
 *     tags: [Configurações]
 *     description: Retorna a lista de categorias disponíveis para chamados
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de categorias obtida com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         type: string
 *                       example: ["Wk Radar", "impressora", "internet", "outro"]
 *       403:
 *         description: Acesso negado - apenas admins
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/config/categorias', authMiddleware, requireAdmin, ConfigController.getCategorias);

/**
 * @swagger
 * /config/prioridades:
 *   get:
 *     summary: Lista prioridades disponíveis (APENAS ADMIN)
 *     tags: [Configurações]
 *     description: Retorna a lista de prioridades disponíveis para chamados
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de prioridades obtida com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         type: string
 *                       example: ["Baixa", "Média", "Alta", "Urgente"]
 *       403:
 *         description: Acesso negado - apenas admins
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/config/prioridades', authMiddleware, requireAdmin, ConfigController.getPrioridades);

/**
 * @swagger
 * /config/status:
 *   get:
 *     summary: Lista status de chamados (APENAS ADMIN)
 *     tags: [Configurações]
 *     description: Retorna a lista de status disponíveis para chamados
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de status obtida com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         type: string
 *                       example: ["Aberto", "Em andamento", "Concluído", "Em atraso"]
 *       403:
 *         description: Acesso negado - apenas admins
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/config/status', authMiddleware, requireAdmin, ConfigController.getStatusChamados);

/**
 * @swagger
 * /config:
 *   get:
 *     summary: Obter todas as configurações (APENAS ADMIN)
 *     tags: [Configurações]
 *     description: Retorna todas as configurações do sistema em uma única requisição
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Configurações obtidas com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         setores:
 *                           type: array
 *                           items:
 *                             type: string
 *                           example: ["TI", "Vendas", "Finanças"]
 *                         categorias_chamados:
 *                           type: array
 *                           items:
 *                             type: string
 *                           example: ["Wk Radar", "impressora", "internet", "outro"]
 *                         prioridades:
 *                           type: array
 *                           items:
 *                             type: string
 *                           example: ["Baixa", "Média", "Alta", "Urgente"]
 *                         status_chamados:
 *                           type: array
 *                           items:
 *                             type: string
 *                           example: ["Aberto", "Em andamento", "Concluído", "Em atraso"]
 *                         tipos_usuario:
 *                           type: array
 *                           items:
 *                             type: string
 *                           example: ["solicitante", "admin"]
 *       403:
 *         description: Acesso negado - apenas admins
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/config', authMiddleware, requireAdmin, ConfigController.getAllConfigs);

export { router as configRoutes };
