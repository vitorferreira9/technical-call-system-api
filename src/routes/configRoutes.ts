import { Router } from 'express';
import { ConfigController } from '@/controllers/configController';
import { authMiddleware } from '@/middlewares/auth';

const router = Router();

/**
 * @swagger
 * /config/setores:
 *   get:
 *     summary: Lista setores disponíveis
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
 *       401:
 *         description: Token de acesso requerido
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
router.get('/config/setores', authMiddleware, ConfigController.getSetores);

/**
 * @swagger
 * /config/categorias:
 *   get:
 *     summary: Lista categorias de chamados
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
 *       401:
 *         description: Token de acesso requerido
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
router.get('/config/categorias', authMiddleware, ConfigController.getCategorias);

/**
 * @swagger
 * /config/prioridades:
 *   get:
 *     summary: Lista prioridades disponíveis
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
 *       401:
 *         description: Token de acesso requerido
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
router.get('/config/prioridades', authMiddleware, ConfigController.getPrioridades);

/**
 * @swagger
 * /config/status:
 *   get:
 *     summary: Lista status de chamados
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
 *       401:
 *         description: Token de acesso requerido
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
router.get('/config/status', authMiddleware, ConfigController.getStatusChamados);

/**
 * @swagger
 * /config:
 *   get:
 *     summary: Obter todas as configurações do sistema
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
 *       401:
 *         description: Token de acesso requerido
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
router.get('/config', authMiddleware, ConfigController.getAllConfigs);

export { router as configRoutes };
