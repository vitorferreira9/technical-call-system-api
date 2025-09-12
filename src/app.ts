import express from 'express';
import { corsMiddleware } from '@/middlewares/cors';
import { routes } from '@/routes';
import { swaggerUi, specs } from '@/config/swagger';

const app = express();

// Middlewares
app.use(corsMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Documentação Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Sistema de Chamados - API Docs'
}));

// Rotas
app.use("/api", routes);

// Rota padrão
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Bem-vindo à API Backend Technical Call System!',
    documentation: `${req.protocol}://${req.get('host')}/api-docs`,
    endpoints: {
      login: `${req.protocol}://${req.get('host')}/api/auth/login`,
      me: `${req.protocol}://${req.get('host')}/api/auth/me`,
      usuarios: `${req.protocol}://${req.get('host')}/api/users`,
      chamados: `${req.protocol}://${req.get('host')}/api/chamados`
    }
  });
});

// Middleware para rotas não encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Rota não encontrada',
    path: req.originalUrl
  });
});

export { app };
