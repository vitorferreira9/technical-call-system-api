import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { supabase, Usuario } from '@/config/supabase';
import { SYSTEM_OPTIONS, isValidSetor } from '@/config/options';

export class UserController {
  static async getUsers(req: Request, res: Response): Promise<void> {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .select('id_usuario, nome, email, departamento, tipo_usuario, data_cadastro')
        .order('data_cadastro', { ascending: false });

      if (error) {
        res.status(500).json({
          success: false,
          message: 'Erro ao buscar usuários',
          error: error.message
        });
        return;
      }

      res.json({
        success: true,
        message: 'Lista de usuários obtida com sucesso',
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

  static async getUserById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      
      const { data, error } = await supabase
        .from('usuarios')
        .select('id_usuario, nome, email, departamento, tipo_usuario, data_cadastro')
        .eq('id_usuario', id)
        .single();

      if (error) {
        res.status(404).json({
          success: false,
          message: 'Usuário não encontrado'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Usuário encontrado',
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

  static async createUser(req: Request, res: Response): Promise<void> {
    try {
      const { nome, email, senha, departamento, tipo_usuario } = req.body;

      if (!nome || !email || !senha || !tipo_usuario) {
        res.status(400).json({
          success: false,
          message: 'Nome, email, senha e tipo de usuário são obrigatórios'
        });
        return;
      }

      // Apenas solicitantes podem ser criados via API
      if (tipo_usuario !== 'solicitante') {
        res.status(400).json({
          success: false,
          message: 'Apenas usuários do tipo "solicitante" podem ser criados via API'
        });
        return;
      }

      // Validar departamento se fornecido
      if (departamento && !isValidSetor(departamento)) {
        res.status(400).json({
          success: false,
          message: `Departamento deve ser: ${SYSTEM_OPTIONS.SETORES.join(', ')}`
        });
        return;
      }

      if (senha.length < 6) {
        res.status(400).json({
          success: false,
          message: 'Senha deve ter pelo menos 6 caracteres'
        });
        return;
      }

      // Hash da senha
      const saltRounds = 10;
      const senhaHash = await bcrypt.hash(senha, saltRounds);

      const { data, error } = await supabase
        .from('usuarios')
        .insert([{
          nome,
          email,
          senha: senhaHash,
          departamento,
          tipo_usuario
        }])
        .select('id_usuario, nome, email, departamento, tipo_usuario, data_cadastro')
        .single();

      if (error) {
        if (error.code === '23505') { // Violação de unique constraint
          res.status(400).json({
            success: false,
            message: 'Email já está em uso'
          });
          return;
        }

        res.status(500).json({
          success: false,
          message: 'Erro ao criar usuário',
          error: error.message
        });
        return;
      }

      res.status(201).json({
        success: true,
        data,
        message: 'Usuário criado com sucesso'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  static async updateUser(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { nome, email, senha, departamento, tipo_usuario } = req.body;

      // Impedir alteração para admin via API
      if (tipo_usuario && tipo_usuario !== 'solicitante') {
        res.status(400).json({
          success: false,
          message: 'Não é possível alterar tipo de usuário para admin via API'
        });
        return;
      }

      // Validar departamento se fornecido
      if (departamento && !isValidSetor(departamento)) {
        res.status(400).json({
          success: false,
          message: `Departamento deve ser: ${SYSTEM_OPTIONS.SETORES.join(', ')}`
        });
        return;
      }

      const updateData: any = {};
      if (nome) updateData.nome = nome;
      if (email) updateData.email = email;
      if (departamento !== undefined) updateData.departamento = departamento;
      if (tipo_usuario) updateData.tipo_usuario = tipo_usuario;
      
      // Se senha foi fornecida, fazer hash
      if (senha) {
        if (senha.length < 6) {
          res.status(400).json({
            success: false,
            message: 'Senha deve ter pelo menos 6 caracteres'
          });
          return;
        }
        const saltRounds = 10;
        updateData.senha = await bcrypt.hash(senha, saltRounds);
      }

      const { data, error } = await supabase
        .from('usuarios')
        .update(updateData)
        .eq('id_usuario', id)
        .select('id_usuario, nome, email, departamento, tipo_usuario, data_cadastro')
        .single();

      if (error) {
        if (error.code === '23505') {
          res.status(400).json({
            success: false,
            message: 'Email já está em uso'
          });
          return;
        }

        res.status(404).json({
          success: false,
          message: 'Usuário não encontrado'
        });
        return;
      }

      res.json({
        success: true,
        data,
        message: 'Usuário atualizado com sucesso'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  static async deleteUser(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const { error } = await supabase
        .from('usuarios')
        .delete()
        .eq('id_usuario', id);

      if (error) {
        res.status(404).json({
          success: false,
          message: 'Usuário não encontrado'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Usuário removido com sucesso'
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