import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { supabase } from '@/config/supabase';

// Extender o tipo Request para incluir user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        nome: string;
        email: string;
        tipo_usuario: 'solicitante' | 'admin';
        departamento?: string;
      };
    }
  }
}

const JWT_SECRET = process.env.JWT_SECRET || 'seu-jwt-secret-super-seguro';

export const authMiddleware = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      res.status(401).json({
        success: false,
        message: 'Token de acesso requerido'
      });
      return;
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    // Buscar dados atualizados do usuário no banco
    const { data: user, error } = await supabase
      .from('usuarios')
      .select('id_usuario, nome, email, tipo_usuario, departamento')
      .eq('id_usuario', decoded.id)
      .single();

    if (error || !user) {
      res.status(401).json({
        success: false,
        message: 'Token inválido'
      });
      return;
    }

    req.user = {
      id: user.id_usuario,
      nome: user.nome,
      email: user.email,
      tipo_usuario: user.tipo_usuario,
      departamento: user.departamento
    };

    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Token inválido'
    });
  }
};
