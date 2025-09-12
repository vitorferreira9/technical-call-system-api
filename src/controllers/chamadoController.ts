import { Request, Response } from 'express';
import { supabase } from '@/config/supabase';
import { SYSTEM_OPTIONS, isValidCategoria, isValidPrioridade, isValidStatus } from '@/config/options';

export class ChamadoController {
  // APENAS ADMIN - Listar todos os chamados
  static async getChamados(req: Request, res: Response): Promise<void> {
    try {
      const { data, error } = await supabase
        .from('chamados')
        .select(`
          *,
          usuario_solicitante:usuarios!chamados_id_usuario_solicitante_fkey(
            id_usuario, nome, email, departamento
          )
        `)
        .order('data_abertura', { ascending: false });

      if (error) {
        res.status(500).json({
          success: false,
          message: 'Erro ao buscar chamados',
          error: error.message
        });
        return;
      }

      res.json({
        success: true,
        message: 'Lista de chamados obtida com sucesso',
        data,
        total: data?.length || 0
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  // APENAS ADMIN - Buscar chamado por ID
  static async getChamadoById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const { data, error } = await supabase
        .from('chamados')
        .select(`
          *,
          usuario_solicitante:usuarios!chamados_id_usuario_solicitante_fkey(
            id_usuario, nome, email, departamento
          )
        `)
        .eq('id_chamado', id)
        .single();

      if (error) {
        res.status(404).json({
          success: false,
          message: 'Chamado não encontrado'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Chamado encontrado',
        data
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  // SOLICITANTES E ADMIN - Criar novo chamado
  static async createChamado(req: Request, res: Response): Promise<void> {
    try {
      const { titulo, descricao, categoria, prioridade } = req.body;
      const userId = req.user?.id;

      if (!titulo || !descricao || !categoria) {
        res.status(400).json({
          success: false,
          message: 'Título, descrição e categoria são obrigatórios'
        });
        return;
      }

      if (!isValidCategoria(categoria)) {
        res.status(400).json({
          success: false,
          message: `Categoria deve ser: ${SYSTEM_OPTIONS.CATEGORIAS_CHAMADOS.join(', ')}`
        });
        return;
      }

      if (prioridade && !isValidPrioridade(prioridade)) {
        res.status(400).json({
          success: false,
          message: `Prioridade deve ser: ${SYSTEM_OPTIONS.PRIORIDADES.join(', ')}`
        });
        return;
      }

      const { data, error } = await supabase
        .from('chamados')
        .insert([{
          id_usuario_solicitante: userId,
          titulo,
          descricao,
          categoria,
          prioridade: prioridade || 'Média',
          status: 'Aberto'
        }])
        .select(`
          *,
          usuario_solicitante:usuarios!chamados_id_usuario_solicitante_fkey(
            id_usuario, nome, email, departamento
          )
        `)
        .single();

      if (error) {
        res.status(500).json({
          success: false,
          message: 'Erro ao criar chamado',
          error: error.message
        });
        return;
      }

      res.status(201).json({
        success: true,
        data,
        message: 'Chamado criado com sucesso'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  // APENAS ADMIN - Atualizar status do chamado
  static async updateStatus(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { status, solucao } = req.body;

      if (!status) {
        res.status(400).json({
          success: false,
          message: 'Status é obrigatório'
        });
        return;
      }

      if (!isValidStatus(status)) {
        res.status(400).json({
          success: false,
          message: `Status deve ser: ${SYSTEM_OPTIONS.STATUS_CHAMADOS.join(', ')}`
        });
        return;
      }

      // Se status é Concluído, solução é obrigatória
      if (status === 'Concluído' && !solucao) {
        res.status(400).json({
          success: false,
          message: 'Solução é obrigatória quando status é Concluído'
        });
        return;
      }

      const updateData: any = { status };
      
      // Adicionar solução se fornecida
      if (solucao) {
        updateData.solucao = solucao;
      }

      // Se status é Concluído, definir data de fechamento
      if (status === 'Concluído') {
        updateData.data_fechamento = new Date().toISOString();
      }

      const { data, error } = await supabase
        .from('chamados')
        .update(updateData)
        .eq('id_chamado', id)
        .select(`
          *,
          usuario_solicitante:usuarios!chamados_id_usuario_solicitante_fkey(
            id_usuario, nome, email, departamento
          )
        `)
        .single();

      if (error) {
        res.status(404).json({
          success: false,
          message: 'Chamado não encontrado'
        });
        return;
      }

      res.json({
        success: true,
        data,
        message: 'Status do chamado atualizado com sucesso'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  // APENAS ADMIN - Deletar chamado
  static async deleteChamado(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const { error } = await supabase
        .from('chamados')
        .delete()
        .eq('id_chamado', id);

      if (error) {
        res.status(404).json({
          success: false,
          message: 'Chamado não encontrado'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Chamado removido com sucesso'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  // USUÁRIOS - Listar seus próprios chamados
  static async getMeusChamados(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.id;

      const { data, error } = await supabase
        .from('chamados')
        .select(`
          *,
          usuario_solicitante:usuarios!chamados_id_usuario_solicitante_fkey(
            id_usuario, nome, email, departamento
          )
        `)
        .eq('id_usuario_solicitante', userId)
        .order('data_abertura', { ascending: false });

      if (error) {
        res.status(500).json({
          success: false,
          message: 'Erro ao buscar seus chamados',
          error: error.message
        });
        return;
      }

      res.json({
        success: true,
        message: 'Lista dos seus chamados obtida com sucesso',
        data,
        total: data?.length || 0
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  // USUÁRIOS - Buscar um dos seus próprios chamados por ID
  static async getMeuChamadoById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.user?.id;

      const { data, error } = await supabase
        .from('chamados')
        .select(`
          *,
          usuario_solicitante:usuarios!chamados_id_usuario_solicitante_fkey(
            id_usuario, nome, email, departamento
          )
        `)
        .eq('id_chamado', id)
        .eq('id_usuario_solicitante', userId)
        .single();

      if (error) {
        res.status(404).json({
          success: false,
          message: 'Chamado não encontrado ou você não tem permissão para visualizá-lo'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Chamado encontrado',
        data
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  // USUÁRIOS - Deletar seus próprios chamados
  static async deleteMeuChamado(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.user?.id;

      // Primeiro verificar se o chamado existe e pertence ao usuário
      const { data: chamado, error: findError } = await supabase
        .from('chamados')
        .select('id_chamado, id_usuario_solicitante, status')
        .eq('id_chamado', id)
        .eq('id_usuario_solicitante', userId)
        .single();

      if (findError || !chamado) {
        res.status(404).json({
          success: false,
          message: 'Chamado não encontrado ou você não tem permissão para deletá-lo'
        });
        return;
      }

      // Não permitir deletar chamados já concluídos
      if (chamado.status === 'Concluído') {
        res.status(400).json({
          success: false,
          message: 'Não é possível deletar chamados já concluídos'
        });
        return;
      }

      const { error } = await supabase
        .from('chamados')
        .delete()
        .eq('id_chamado', id)
        .eq('id_usuario_solicitante', userId);

      if (error) {
        res.status(500).json({
          success: false,
          message: 'Erro ao deletar chamado',
          error: error.message
        });
        return;
      }

      res.json({
        success: true,
        message: 'Seu chamado foi removido com sucesso'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  // ADMIN - Editar qualquer chamado (incluindo status e solução)
  static async editChamado(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { titulo, descricao, categoria, prioridade, status, solucao } = req.body;

      // Verificar se o chamado existe
      const { data: chamadoExistente, error: findError } = await supabase
        .from('chamados')
        .select('id_chamado, status, solucao')
        .eq('id_chamado', id)
        .single();

      if (findError || !chamadoExistente) {
        res.status(404).json({
          success: false,
          message: 'Chamado não encontrado'
        });
        return;
      }

      // Validar dados se fornecidos
      if (categoria && !isValidCategoria(categoria)) {
        res.status(400).json({
          success: false,
          message: `Categoria deve ser: ${SYSTEM_OPTIONS.CATEGORIAS_CHAMADOS.join(', ')}`
        });
        return;
      }

      if (prioridade && !isValidPrioridade(prioridade)) {
        res.status(400).json({
          success: false,
          message: `Prioridade deve ser: ${SYSTEM_OPTIONS.PRIORIDADES.join(', ')}`
        });
        return;
      }

      if (status && !isValidStatus(status)) {
        res.status(400).json({
          success: false,
          message: `Status deve ser: ${SYSTEM_OPTIONS.STATUS_CHAMADOS.join(', ')}`
        });
        return;
      }

      // Se status é Concluído, solução é obrigatória
      if (status === 'Concluído' && !solucao && !chamadoExistente.solucao) {
        res.status(400).json({
          success: false,
          message: 'Solução é obrigatória quando status é Concluído'
        });
        return;
      }

      // Preparar dados para atualização (apenas campos fornecidos)
      const updateData: any = {};
      if (titulo !== undefined) updateData.titulo = titulo;
      if (descricao !== undefined) updateData.descricao = descricao;
      if (categoria !== undefined) updateData.categoria = categoria;
      if (prioridade !== undefined) updateData.prioridade = prioridade;
      if (status !== undefined) updateData.status = status;
      if (solucao !== undefined) updateData.solucao = solucao;

      // Se status está sendo alterado para Concluído, definir data de fechamento
      if (status === 'Concluído') {
        updateData.data_fechamento = new Date().toISOString();
      }

      // Verificar se há algo para atualizar
      if (Object.keys(updateData).length === 0) {
        res.status(400).json({
          success: false,
          message: 'Nenhum campo para atualizar foi fornecido'
        });
        return;
      }

      const { data, error } = await supabase
        .from('chamados')
        .update(updateData)
        .eq('id_chamado', id)
        .select(`
          *,
          usuario_solicitante:usuarios!chamados_id_usuario_solicitante_fkey(
            id_usuario, nome, email, departamento
          )
        `)
        .single();

      if (error) {
        res.status(500).json({
          success: false,
          message: 'Erro ao atualizar chamado',
          error: error.message
        });
        return;
      }

      res.json({
        success: true,
        message: 'Chamado atualizado com sucesso',
        data
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }
}