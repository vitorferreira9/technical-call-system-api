import { Request, Response } from 'express';
import { SYSTEM_OPTIONS } from '@/config/options';

export class ConfigController {
  // APENAS ADMIN - Listar setores disponíveis
  static async getSetores(req: Request, res: Response): Promise<void> {
    try {
      res.json({
        success: true,
        message: 'Lista de setores obtida com sucesso',
        data: SYSTEM_OPTIONS.SETORES
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  // APENAS ADMIN - Listar categorias de chamados disponíveis
  static async getCategorias(req: Request, res: Response): Promise<void> {
    try {
      res.json({
        success: true,
        message: 'Lista de categorias obtida com sucesso',
        data: SYSTEM_OPTIONS.CATEGORIAS_CHAMADOS
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  // APENAS ADMIN - Listar prioridades disponíveis
  static async getPrioridades(req: Request, res: Response): Promise<void> {
    try {
      res.json({
        success: true,
        message: 'Lista de prioridades obtida com sucesso',
        data: SYSTEM_OPTIONS.PRIORIDADES
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  // APENAS ADMIN - Listar status de chamados disponíveis
  static async getStatusChamados(req: Request, res: Response): Promise<void> {
    try {
      res.json({
        success: true,
        message: 'Lista de status obtida com sucesso',
        data: SYSTEM_OPTIONS.STATUS_CHAMADOS
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  // APENAS ADMIN - Obter todas as configurações do sistema
  static async getAllConfigs(req: Request, res: Response): Promise<void> {
    try {
      res.json({
        success: true,
        message: 'Configurações do sistema obtidas com sucesso',
        data: {
          setores: SYSTEM_OPTIONS.SETORES,
          categorias_chamados: SYSTEM_OPTIONS.CATEGORIAS_CHAMADOS,
          prioridades: SYSTEM_OPTIONS.PRIORIDADES,
          status_chamados: SYSTEM_OPTIONS.STATUS_CHAMADOS,
          tipos_usuario: SYSTEM_OPTIONS.TIPOS_USUARIO
        }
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
