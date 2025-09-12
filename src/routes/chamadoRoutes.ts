import { Router } from 'express';
import { ChamadoController } from '@/controllers/chamadoController';
import { authMiddleware } from '@/middlewares/auth';
import { requireAdmin, requireSolicitanteOrAdmin } from '@/middlewares/roles';

const router = Router();

/**
 * @swagger
 * /chamados:
 *   get:
 *     summary: Lista todos os chamados (APENAS ADMIN)
 *     tags: [Chamados]
 *     description: Retorna uma lista de todos os chamados do sistema
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de chamados obtida com sucesso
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
 *                         $ref: '#/components/schemas/Chamado'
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
router.get('/chamados', authMiddleware, requireAdmin, ChamadoController.getChamados);

/**
 * @swagger
 * /chamados/{id}:
 *   get:
 *     summary: Busca chamado por ID (APENAS ADMIN)
 *     tags: [Chamados]
 *     description: Retorna os dados de um chamado específico
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do chamado
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Chamado encontrado
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Chamado'
 *       403:
 *         description: Acesso negado - apenas admins
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Chamado não encontrado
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
router.get('/chamados/:id', authMiddleware, requireAdmin, ChamadoController.getChamadoById);

/**
 * @swagger
 * /chamados:
 *   post:
 *     summary: Cria novo chamado (SOLICITANTES E ADMINS)
 *     tags: [Chamados]
 *     description: Permite que usuários autenticados criem novos chamados
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - titulo
 *               - descricao
 *               - categoria
 *             properties:
 *               titulo:
 *                 type: string
 *                 description: Título/resumo do chamado
 *                 example: "Problema com impressora"
 *               descricao:
 *                 type: string
 *                 description: Descrição detalhada do problema
 *                 example: "A impressora do setor não está funcionando corretamente"
 *               categoria:
 *                 type: string
 *                 enum: [hardware, software, rede, infraestrutura, outros]
 *                 description: Categoria do chamado
 *                 example: "hardware"
 *               prioridade:
 *                 type: string
 *                 enum: [Baixa, Média, Alta, Urgente]
 *                 description: "Prioridade do chamado - opcional, padrão: Média"
 *                 example: "Média"
 *           examples:
 *             hardware:
 *               summary: Problema de Hardware
 *               value:
 *                 titulo: "Problema com impressora"
 *                 descricao: "A impressora não está imprimindo documentos"
 *                 categoria: "hardware"
 *                 prioridade: "Alta"
 *             software:
 *               summary: Problema de Software
 *               value:
 *                 titulo: "Sistema lento"
 *                 descricao: "O sistema está muito lento para carregar"
 *                 categoria: "software"
 *                 prioridade: "Média"
 *     responses:
 *       201:
 *         description: Chamado criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Chamado'
 *       400:
 *         description: Dados inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Token inválido ou não fornecido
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
router.post('/chamados', authMiddleware, requireSolicitanteOrAdmin, ChamadoController.createChamado);

/**
 * @swagger
 * /chamados/{id}/status:
 *   put:
 *     summary: Atualiza status do chamado (APENAS ADMIN)
 *     tags: [Chamados]
 *     description: Permite que admins atualizem o status e solução dos chamados
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do chamado
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AtualizarStatusChamado'
 *           examples:
 *             em_andamento:
 *               summary: Marcar como Em andamento
 *               value:
 *                 status: "Em andamento"
 *             concluido:
 *               summary: Concluir com solução
 *               value:
 *                 status: "Concluído"
 *                 solucao: "Problema resolvido substituindo o cartucho de tinta"
 *             em_atraso:
 *               summary: Marcar como Em atraso
 *               value:
 *                 status: "Em atraso"
 *     responses:
 *       200:
 *         description: Status atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Chamado'
 *       400:
 *         description: Dados inválidos ou solução obrigatória
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       403:
 *         description: Acesso negado - apenas admins
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Chamado não encontrado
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
router.put('/chamados/:id/status', authMiddleware, requireAdmin, ChamadoController.updateStatus);

/**
 * @swagger
 * /chamados/{id}:
 *   delete:
 *     summary: Remove chamado (APENAS ADMIN)
 *     tags: [Chamados]
 *     description: Remove um chamado do sistema
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do chamado
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Chamado removido com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 *       403:
 *         description: Acesso negado - apenas admins
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Chamado não encontrado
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
router.delete('/chamados/:id', authMiddleware, requireAdmin, ChamadoController.deleteChamado);

export { router as chamadoRoutes };