/**
 * Configurações centralizadas do sistema
 * Para adicionar ou remover opções, edite este arquivo
 */

export const SYSTEM_OPTIONS = {
  // Categorias de chamados
  CATEGORIAS_CHAMADOS: [
    'Wk Radar',
    'impressora', 
    'internet',
    'outro'
  ] as const,

  // Setores/Departamentos disponíveis
  SETORES: [
    'TI',
    'Vendas',
    'Finanças'
  ] as const,

  // Status possíveis para chamados
  STATUS_CHAMADOS: [
    'Aberto',
    'Em andamento', 
    'Concluído',
    'Em atraso'
  ] as const,

  // Prioridades de chamados
  PRIORIDADES: [
    'Baixa',
    'Média',
    'Alta',
    'Urgente'
  ] as const,

  // Tipos de usuário
  TIPOS_USUARIO: [
    'solicitante',
    'admin'
  ] as const
};

// Tipos TypeScript derivados das configurações
export type CategoriasChamados = typeof SYSTEM_OPTIONS.CATEGORIAS_CHAMADOS[number];
export type Setores = typeof SYSTEM_OPTIONS.SETORES[number];
export type StatusChamados = typeof SYSTEM_OPTIONS.STATUS_CHAMADOS[number];
export type Prioridades = typeof SYSTEM_OPTIONS.PRIORIDADES[number];
export type TiposUsuario = typeof SYSTEM_OPTIONS.TIPOS_USUARIO[number];

// Funções auxiliares para validação
export const isValidCategoria = (categoria: string): categoria is CategoriasChamados => {
  return SYSTEM_OPTIONS.CATEGORIAS_CHAMADOS.includes(categoria as CategoriasChamados);
};

export const isValidSetor = (setor: string): setor is Setores => {
  return SYSTEM_OPTIONS.SETORES.includes(setor as Setores);
};

export const isValidStatus = (status: string): status is StatusChamados => {
  return SYSTEM_OPTIONS.STATUS_CHAMADOS.includes(status as StatusChamados);
};

export const isValidPrioridade = (prioridade: string): prioridade is Prioridades => {
  return SYSTEM_OPTIONS.PRIORIDADES.includes(prioridade as Prioridades);
};

export const isValidTipoUsuario = (tipo: string): tipo is TiposUsuario => {
  return SYSTEM_OPTIONS.TIPOS_USUARIO.includes(tipo as TiposUsuario);
};
