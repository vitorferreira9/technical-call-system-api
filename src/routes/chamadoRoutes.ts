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

/**
 * @swagger
 * /meus-chamados:
 *   get:
 *     summary: Lista os chamados do usuário autenticado
 *     tags: [Chamados]
 *     description: Retorna uma lista de todos os chamados criados pelo usuário logado
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de chamados do usuário obtida com sucesso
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
router.get('/meus-chamados', authMiddleware, ChamadoController.getMeusChamados);

/**
 * @swagger
 * /meus-chamados/{id}:
 *   get:
 *     summary: Busca um chamado específico do usuário autenticado
 *     tags: [Chamados]
 *     description: Retorna os dados de um chamado específico criado pelo usuário logado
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
 *       401:
 *         description: Token inválido ou não fornecido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Chamado não encontrado ou sem permissão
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
router.get('/meus-chamados/:id', authMiddleware, ChamadoController.getMeuChamadoById);

/**
 * @swagger
 * /meus-chamados/{id}:
 *   delete:
 *     summary: Remove um chamado do usuário autenticado
 *     tags: [Chamados]
 *     description: Permite que o usuário delete seus próprios chamados (exceto os já concluídos)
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
 *       400:
 *         description: Não é possível deletar chamados concluídos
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
 *       404:
 *         description: Chamado não encontrado ou sem permissão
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
router.delete('/meus-chamados/:id', authMiddleware, ChamadoController.deleteMeuChamado);


/**
 * @swagger
 * /chamados/{id}:
 *   put:
 *     summary: Edita qualquer chamado (APENAS ADMIN)
 *     tags: [Chamados]
 *     description: Permite que admins editem qualquer chamado, incluindo status, solução e todos os outros campos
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
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *                 description: Novo título do chamado
 *                 example: "Problema com impressora - Resolvido"
 *               descricao:
 *                 type: string
 *                 description: Nova descrição do chamado
 *                 example: "Problema resolvido após substituição do cartucho"
 *               categoria:
 *                 type: string
 *                 description: Nova categoria do chamado
 *                 example: "impressora"
 *               prioridade:
 *                 type: string
 *                 enum: [Baixa, Média, Alta, Urgente]
 *                 description: Nova prioridade do chamado
 *                 example: "Alta"
 *               status:
 *                 type: string
 *                 enum: [Aberto, Em andamento, Concluído, Em atraso]
 *                 description: Novo status do chamado
 *                 example: "Concluído"
 *               solucao:
 *                 type: string
 *                 description: Solução aplicada (obrigatória se status for Concluído)
 *                 example: "Cartucho de tinta substituído e cabeçotes limpos"
 *           examples:
 *             update_status:
 *               summary: Atualizar apenas status
 *               value:
 *                 status: "Em andamento"
 *             complete_ticket:
 *               summary: Concluir chamado
 *               value:
 *                 status: "Concluído"
 *                 solucao: "Problema resolvido substituindo o cartucho de tinta"
 *             full_edit:
 *               summary: Edição completa
 *               value:
 *                 titulo: "Problema com impressora - Resolvido"
 *                 descricao: "Impressora não funcionava devido a cartucho vazio"
 *                 categoria: "impressora"
 *                 prioridade: "Média"
 *                 status: "Concluído"
 *                 solucao: "Cartucho substituído e teste realizado"
 *     responses:
 *       200:
 *         description: Chamado atualizado com sucesso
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
router.put('/chamados/:id', authMiddleware, requireAdmin, ChamadoController.editChamado);

export { router as chamadoRoutes };