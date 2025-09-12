import cors from 'cors';
import { serverConfig } from '@/config/server';

export const corsMiddleware = cors(serverConfig.cors);
