import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { supabase } from '@/config/supabase';

const JWT_SECRET: string = process.env.JWT_SECRET || 'seu-jwt-secret-super-seguro';
const JWT_EXPIRES_IN: string = process.env.JWT_EXPIRES_IN || '24h';

export class AuthController {
  static async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, senha } = req.body;

      if (!email || !senha) {
        res.status(400).json({
          success: false,
          message: 'Email e senha são obrigatórios'
        });
        return;
      }

      // Buscar usuário por email
      const { data: user, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('email', email)
        .single();

      if (error || !user) {
        res.status(401).json({
          success: false,
          message: 'Credenciais inválidas'
        });
        return;
      }

      // Verificar senha
      const senhaValida = await bcrypt.compare(senha, user.senha);
      if (!senhaValida) {
        res.status(401).json({
          success: false,
          message: 'Credenciais inválidas'
        });
        return;
      }

      // Gerar token JWT
      const payload = {
        id: user.id_usuario,
        email: user.email,
        tipo_usuario: user.tipo_usuario
      };
      
      const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });

      // Retornar apenas dados essenciais para o cliente
      const userData = {
        id_usuario: user.id_usuario,
        tipo_usuario: user.tipo_usuario
      };

      res.json({
        success: true,
        message: 'Login realizado com sucesso',
        data: {
          user: userData,
          token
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

  static async me(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({
          success: false,
          message: 'Usuário não autenticado'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Dados do usuário autenticado',
        data: req.user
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
