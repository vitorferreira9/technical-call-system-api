import { Request, Response } from 'express';

export class TestController {
  static async getTest(req: Request, res: Response): Promise<void> {
    try {
      const response = {
        success: true,
        message: 'API funcionando corretamente!',
        timestamp: new Date().toISOString(),
        data: {
          version: '1.0.0',
          environment: process.env.NODE_ENV || 'development'
        }
      };

      res.status(200).json(response);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      });
    }
  }

  static async getOk(req: Request, res: Response): Promise<void> {
    res.status(200).send('OK');
  }
}
