import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Variáveis de ambiente do Supabase não configuradas');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false
  }
});

export interface Usuario {
  id_usuario: number;
  nome: string;
  email: string;
  senha: string;
  departamento?: string;
  tipo_usuario: 'solicitante' | 'admin';
  data_cadastro: string;
}

export interface UsuarioInput {
  nome: string;
  email: string;
  senha: string;
  departamento?: string;
  tipo_usuario: 'solicitante' | 'admin';
}

export interface Chamado {
  id_chamado: number;
  id_usuario_solicitante: number;
  titulo: string;
  descricao: string;
  categoria: string;
  status: 'Aberto' | 'Em andamento' | 'Concluído' | 'Em atraso';
  prioridade: 'Baixa' | 'Média' | 'Alta' | 'Urgente';
  data_abertura: string;
  data_fechamento?: string;
  solucao?: string;
  usuario_solicitante?: Usuario;
}
