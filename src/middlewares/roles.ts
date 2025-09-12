import { Request, Response, NextFunction } from 'express';

export const requireAdmin = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.user) {
    res.status(401).json({
      success: false,
      message: 'Usuário não autenticado'
    });
    return;
  }

  if (req.user.tipo_usuario !== 'admin') {
    res.status(403).json({
      success: false,
      message: 'Acesso negado. Apenas administradores podem realizar esta ação.'
    });
    return;
  }

  next();
};

export const requireSolicitanteOrAdmin = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.user) {
    res.status(401).json({
      success: false,
      message: 'Usuário não autenticado'
    });
    return;
  }

  if (!['solicitante', 'admin'].includes(req.user.tipo_usuario)) {
    res.status(403).json({
      success: false,
      message: 'Acesso negado.'
    });
    return;
  }

  next();
};
