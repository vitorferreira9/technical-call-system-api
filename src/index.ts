import 'dotenv/config';
import { app } from '@/app';
import { serverConfig } from '@/config/server';

const PORT = serverConfig.port;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`🧪 Rota de teste: http://localhost:${PORT}/api/test`);
});
