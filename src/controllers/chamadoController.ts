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
}