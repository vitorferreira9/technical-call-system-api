# 📋 Lógica de Integração Frontend - Sistema de Chamados Técnicos

Este documento contém a lógica necessária para integrar o frontend com a API backend já desenvolvida.

## 🎯 Visão Geral

O frontend deve consumir a API backend e gerenciar dois tipos de usuários: **Administradores** e **Solicitantes**.

## 🔗 Integração com Backend

### Configuração do Cliente API

#### services/api.ts
```typescript
import axios from 'axios';

// Criar instância do axios
const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token em todas as requisições
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor para tratar respostas e erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token inválido ou expirado
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

### Services por Módulo

#### services/auth.service.ts
```typescript
import api from './api';

interface LoginData {
  email: string;
  senha: string;
}

interface LoginResponse {
  token: string;
  usuario: {
    id: number;
    nome: string;
    email: string;
    tipo_usuario: 'admin' | 'solicitante';
    departamento: string;
  };
}

export const authService = {
  // Login do usuário
  async login(data: LoginData): Promise<LoginResponse> {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  // Obter dados do usuário logado
  async getMe() {
    const response = await api.get('/auth/me');
    return response.data;
  },
};
```

#### services/user.service.ts
```typescript
import api from './api';

interface Usuario {
  id: number;
  nome: string;
  email: string;
  tipo_usuario: 'admin' | 'solicitante';
  departamento: string;
  created_at: string;
  updated_at: string;
}

interface CreateUserData {
  nome: string;
  email: string;
  senha: string;
  departamento: string;
}

interface UpdateUserData {
  nome?: string;
  email?: string;
  senha?: string;
  departamento?: string;
}

export const userService = {
  // Listar todos os usuários (Admin apenas)
  async getUsers(): Promise<Usuario[]> {
    const response = await api.get('/users');
    return response.data;
  },

  // Obter usuário por ID (Admin apenas)
  async getUserById(id: number): Promise<Usuario> {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  // Criar novo usuário (Admin apenas)
  async createUser(data: CreateUserData): Promise<Usuario> {
    const response = await api.post('/users', data);
    return response.data;
  },

  // Atualizar usuário (Admin apenas)
  async updateUser(id: number, data: UpdateUserData): Promise<Usuario> {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  },

  // Deletar usuário (Admin apenas)
  async deleteUser(id: number): Promise<void> {
    await api.delete(`/users/${id}`);
  },
};
```

#### services/chamado.service.ts
```typescript
import api from './api';

interface Chamado {
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  prioridade: string;
  status: string;
  id_usuario_solicitante: number;
  usuario_solicitante: {
    nome: string;
    email: string;
    departamento: string;
  };
  created_at: string;
  updated_at: string;
}

interface CreateChamadoData {
  titulo: string;
  descricao: string;
  categoria: string;
  prioridade?: string; // Opcional, padrão: "Média"
}

interface UpdateStatusData {
  status: 'Aberto' | 'Em andamento' | 'Concluído' | 'Em atraso';
}

export const chamadoService = {
  // Listar chamados (Admin: todos, Solicitante: próprios)
  async getChamados(): Promise<Chamado[]> {
    const response = await api.get('/chamados');
    return response.data;
  },

  // Obter chamado por ID
  async getChamadoById(id: number): Promise<Chamado> {
    const response = await api.get(`/chamados/${id}`);
    return response.data;
  },

  // Criar novo chamado (Solicitante ou Admin)
  async createChamado(data: CreateChamadoData): Promise<Chamado> {
    const response = await api.post('/chamados', data);
    return response.data;
  },

  // Atualizar status do chamado (Admin apenas)
  async updateStatus(id: number, data: UpdateStatusData): Promise<Chamado> {
    const response = await api.put(`/chamados/${id}/status`, data);
    return response.data;
  },

  // Deletar chamado (Admin apenas)
  async deleteChamado(id: number): Promise<void> {
    await api.delete(`/chamados/${id}`);
  },
};
```

#### services/config.service.ts
```typescript
import api from './api';

interface SystemConfig {
  CATEGORIAS_CHAMADOS: string[];
  SETORES: string[];
  STATUS_CHAMADOS: string[];
  PRIORIDADES: string[];
  TIPOS_USUARIO: string[];
}

export const configService = {
  // Obter todas as configurações (Admin apenas)
  async getAllConfigs(): Promise<SystemConfig> {
    const response = await api.get('/config');
    return response.data;
  },

  // Obter setores disponíveis (Admin apenas)
  async getSetores(): Promise<string[]> {
    const response = await api.get('/config/setores');
    return response.data;
  },

  // Obter categorias de chamados (Admin apenas)
  async getCategorias(): Promise<string[]> {
    const response = await api.get('/config/categorias');
    return response.data;
  },

  // Obter prioridades (Admin apenas)
  async getPrioridades(): Promise<string[]> {
    const response = await api.get('/config/prioridades');
    return response.data;
  },

  // Obter status possíveis (Admin apenas)
  async getStatus(): Promise<string[]> {
    const response = await api.get('/config/status');
    return response.data;
  },
};
```

### Gerenciamento de Autenticação

#### utils/auth.utils.ts
```typescript
interface User {
  id: number;
  nome: string;
  email: string;
  tipo_usuario: 'admin' | 'solicitante';
  departamento: string;
}

export const authUtils = {
  // Salvar token e usuário no localStorage
  saveAuth(token: string, user: User): void {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  },

  // Obter token do localStorage
  getToken(): string | null {
    return localStorage.getItem('token');
  },

  // Obter usuário do localStorage
  getUser(): User | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Verificar se usuário está logado
  isAuthenticated(): boolean {
    return !!this.getToken();
  },

  // Verificar se usuário é admin
  isAdmin(): boolean {
    const user = this.getUser();
    return user?.tipo_usuario === 'admin';
  },

  // Fazer logout
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};
```

### Hooks Personalizados

#### hooks/useAuth.ts
```typescript
import { useState, useEffect } from 'react';
import { authService } from '../services/auth.service';
import { authUtils } from '../utils/auth.utils';

export const useAuth = () => {
  const [user, setUser] = useState(authUtils.getUser());
  const [loading, setLoading] = useState(false);

  const login = async (email: string, senha: string) => {
    setLoading(true);
    try {
      const response = await authService.login({ email, senha });
      authUtils.saveAuth(response.token, response.usuario);
      setUser(response.usuario);
      return response;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authUtils.logout();
    setUser(null);
    window.location.href = '/login';
  };

  const validateToken = async () => {
    if (!authUtils.isAuthenticated()) return;
    
    try {
      const userData = await authService.getMe();
      setUser(userData);
    } catch (error) {
      logout();
    }
  };

  useEffect(() => {
    validateToken();
  }, []);

  return {
    user,
    loading,
    login,
    logout,
    isAuthenticated: authUtils.isAuthenticated(),
    isAdmin: authUtils.isAdmin(),
  };
};
```

### Tratamento de Erros

#### utils/error.utils.ts
```typescript
interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

export const errorUtils = {
  // Extrair mensagem de erro da resposta da API
  getErrorMessage(error: any): string {
    if (error.response?.data?.message) {
      return error.response.data.message;
    }
    
    if (error.response?.data?.error) {
      return error.response.data.error;
    }

    if (error.message) {
      return error.message;
    }

    return 'Erro inesperado. Tente novamente.';
  },

  // Verificar se é erro de rede
  isNetworkError(error: any): boolean {
    return !error.response && error.code === 'NETWORK_ERROR';
  },

  // Verificar se é erro de autorização
  isAuthError(error: any): boolean {
    return error.response?.status === 401;
  },

  // Verificar se é erro de permissão
  isPermissionError(error: any): boolean {
    return error.response?.status === 403;
  },
};
```

### Lógica de Uso nos Componentes

#### Exemplo: Login Component
```typescript
const LoginPage = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (data: { email: string; senha: string }) => {
    try {
      await login(data.email, data.senha);
      navigate('/dashboard');
    } catch (error) {
      const message = errorUtils.getErrorMessage(error);
      // Mostrar toast de erro
      toast.error(message);
    }
  };

  // JSX do componente...
};
```

#### Exemplo: Lista de Chamados
```typescript
const ChamadosPage = () => {
  const [chamados, setChamados] = useState<Chamado[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useAuth();

  useEffect(() => {
    loadChamados();
  }, []);

  const loadChamados = async () => {
    try {
      const data = await chamadoService.getChamados();
      setChamados(data);
    } catch (error) {
      const message = errorUtils.getErrorMessage(error);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id: number, status: string) => {
    if (!isAdmin) return;
    
    try {
      await chamadoService.updateStatus(id, { status });
      await loadChamados(); // Recarregar lista
      toast.success('Status atualizado com sucesso!');
    } catch (error) {
      const message = errorUtils.getErrorMessage(error);
      toast.error(message);
    }
  };

  // JSX do componente...
};
```

## 🎨 Design System

### Paleta de Cores (Sugestão)
```css
/* Cores Principais */
--primary: #3B82F6;      /* Blue 500 */
--primary-dark: #1D4ED8; /* Blue 700 */
--secondary: #64748B;    /* Slate 500 */

/* Status */
--success: #10B981;      /* Emerald 500 */
--warning: #F59E0B;      /* Amber 500 */
--error: #EF4444;        /* Red 500 */
--info: #06B6D4;         /* Cyan 500 */

/* Neutrals */
--gray-50: #F8FAFC;
--gray-100: #F1F5F9;
--gray-200: #E2E8F0;
--gray-300: #CBD5E1;
--gray-400: #94A3B8;
--gray-500: #64748B;
--gray-600: #475569;
--gray-700: #334155;
--gray-800: #1E293B;
--gray-900: #0F172A;
```

### Tipografia
- **Fonte Principal**: Inter ou System UI
- **Tamanhos**: text-xs, text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl

### Espaçamento
- **Padrão Tailwind**: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px

## 📱 Estrutura de Páginas

### 1. **Página de Login** (`/login`)
- Formulário com email e senha
- Validação de campos obrigatórios
- Redirecionamento baseado no tipo de usuário
- Tratamento de erros de autenticação

### 2. **Dashboard** (`/dashboard`)
- **Admin**: Visão geral com estatísticas dos chamados
- **Solicitante**: Seus chamados recentes e opção de criar novo

### 3. **Gerenciamento de Chamados**

#### **Lista de Chamados** (`/chamados`)
- **Admin**: Todos os chamados com filtros (status, categoria, prioridade, usuário)
- **Solicitante**: Apenas seus chamados
- Tabela responsiva com paginação
- Botões de ação (visualizar, editar status, deletar)

#### **Criar Chamado** (`/chamados/novo`)
- Formulário com:
  - Título (obrigatório)
  - Descrição (obrigatória)
  - Categoria (select com opções da API)
  - Prioridade (select, padrão: "Média")
  - Setor do solicitante (readonly, baseado no usuário logado)

#### **Detalhes do Chamado** (`/chamados/:id`)
- Visualização completa dos dados
- **Admin**: Botão para alterar status
- **Admin**: Botão para deletar
- Histórico de alterações (se implementado no backend)

### 4. **Gerenciamento de Usuários** (Admin apenas)

#### **Lista de Usuários** (`/usuarios`)
- Tabela com todos os usuários
- Filtros por setor e tipo
- Botões para criar, editar e deletar

#### **Criar Usuário** (`/usuarios/novo`)
- Formulário com:
  - Nome (obrigatório)
  - Email (obrigatório, único)
  - Senha (obrigatória, mínimo 6 caracteres)
  - Setor (select com opções da API)
  - Tipo de usuário (readonly: sempre "solicitante")

#### **Editar Usuário** (`/usuarios/:id/editar`)
- Formulário similar ao de criação
- Senha opcional (apenas se quiser alterar)

### 5. **Perfil do Usuário** (`/perfil`)
- Visualização e edição dos próprios dados
- Alteração de senha

## 🧩 Componentes Principais

### Layout
```tsx
// Layout principal com sidebar e header
<AppLayout>
  <Sidebar />
  <MainContent>
    <Header />
    <Outlet />
  </MainContent>
</AppLayout>
```

### Componentes de UI
- `Button` - Botões com variantes (primary, secondary, danger)
- `Input` - Campos de entrada com validação
- `Select` - Dropdown com opções
- `Table` - Tabela responsiva com paginação
- `Modal` - Modais para confirmações e formulários
- `Card` - Cards para conteúdo
- `Badge` - Para status dos chamados
- `Toast` - Notificações
- `LoadingSpinner` - Indicador de carregamento

### Componentes Específicos
- `ChamadoCard` - Card para exibir chamado
- `ChamadoForm` - Formulário de criação/edição
- `UserForm` - Formulário de usuário
- `StatusBadge` - Badge colorido para status
- `PriorityIndicator` - Indicador visual de prioridade

## 🔐 Gerenciamento de Autenticação

### Hook personalizado
```tsx
const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const login = async (email: string, password: string) => {
    // Implementar login
  };
  
  const logout = () => {
    // Implementar logout
  };
  
  const isAdmin = () => user?.tipo_usuario === 'admin';
  
  return { user, login, logout, loading, isAdmin };
};
```

### Proteção de rotas
```tsx
<ProtectedRoute requireAuth>
  <AdminRoute requireAdmin>
    <UsuariosPage />
  </AdminRoute>
</ProtectedRoute>
```

## 📊 Estados dos Chamados

### Cores por Status
- **Aberto**: Blue (bg-blue-100, text-blue-800)
- **Em andamento**: Yellow (bg-yellow-100, text-yellow-800)
- **Concluído**: Green (bg-green-100, text-green-800)
- **Em atraso**: Red (bg-red-100, text-red-800)

### Cores por Prioridade
- **Baixa**: Gray (bg-gray-100, text-gray-800)
- **Média**: Blue (bg-blue-100, text-blue-800)
- **Alta**: Orange (bg-orange-100, text-orange-800)
- **Urgente**: Red (bg-red-100, text-red-800)

## 🚦 Navegação e Roteamento

### Estrutura de Rotas
```
/
├── /login (público)
├── /dashboard (protegido)
├── /chamados (protegido)
│   ├── /novo (protegido)
│   └── /:id (protegido)
├── /usuarios (admin apenas)
│   ├── /novo (admin apenas)
│   └── /:id/editar (admin apenas)
└── /perfil (protegido)
```

### Menu de Navegação

#### Para Administradores
- Dashboard
- Chamados
- Usuários
- Perfil
- Sair

#### Para Solicitantes
- Dashboard
- Meus Chamados
- Novo Chamado
- Perfil
- Sair

## 📱 Responsividade

### Breakpoints (Tailwind)
- **sm**: 640px - Mobile grande
- **md**: 768px - Tablet
- **lg**: 1024px - Desktop pequeno
- **xl**: 1280px - Desktop grande

### Comportamento Responsivo
- **Mobile**: Sidebar colapsível, tabelas com scroll horizontal
- **Tablet**: Sidebar sempre visível, layout adaptativo
- **Desktop**: Layout completo com sidebar fixa

## 🔄 Estados de Carregamento

### Indicadores
- **Skeleton Loading** para tabelas e cards
- **Spinner** para ações específicas
- **Progress Bar** para uploads (futuro)

### Estados de Erro
- **Empty State** quando não há dados
- **Error Boundary** para erros não tratados
- **Retry Button** para tentar novamente

## 📋 Validações de Formulário

### Regras de Validação

#### Login
- Email: obrigatório, formato válido
- Senha: obrigatória, mínimo 6 caracteres

#### Criar Chamado
- Título: obrigatório, máximo 100 caracteres
- Descrição: obrigatória, máximo 1000 caracteres
- Categoria: obrigatória, deve estar na lista válida
- Prioridade: obrigatória, deve estar na lista válida

#### Criar/Editar Usuário
- Nome: obrigatório, máximo 100 caracteres
- Email: obrigatório, formato válido, único
- Senha: obrigatória na criação, mínimo 6 caracteres
- Setor: obrigatório, deve estar na lista válida

## 🎯 Features Futuras (Opcionais)

### Funcionalidades Avançadas
- **Notificações em tempo real** (WebSocket)
- **Upload de anexos** nos chamados
- **Histórico de alterações** detalhado
- **Dashboard com gráficos** e métricas
- **Filtros avançados** com múltiplos critérios
- **Exportação** de relatórios (PDF/Excel)
- **Tema dark/light**
- **Internacionalização** (i18n)

### Melhorias de UX
- **Auto-save** em formulários longos
- **Busca global** por chamados
- **Tags personalizadas** para organização
- **Comentários** nos chamados
- **Timeline** de atividades

## 🏗️ Estrutura de Pastas Sugerida

```
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ui/          # Componentes básicos
│   │   ├── forms/       # Formulários específicos
│   │   └── layout/      # Layout e navegação
│   ├── hooks/           # Custom hooks
│   ├── lib/             # Configurações e utilitários
│   ├── pages/           # Páginas da aplicação
│   ├── services/        # Comunicação com API
│   ├── stores/          # Gerenciamento de estado
│   ├── types/           # Tipos TypeScript
│   └── utils/           # Funções utilitárias
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🚀 Scripts de Desenvolvimento

### Package.json sugerido
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext ts,tsx",
    "type-check": "tsc --noEmit"
  }
}
```

## 📝 Notas de Implementação

### Prioridades de Desenvolvimento
1. **Fase 1**: Autenticação e layout básico
2. **Fase 2**: CRUD de chamados para solicitantes
3. **Fase 3**: Funcionalidades administrativas
4. **Fase 4**: Melhorias de UX e responsividade
5. **Fase 5**: Features avançadas

### Considerações Técnicas
- Implementar **Error Boundaries** para capturar erros
- Usar **React.memo** para otimizar re-renders
- Implementar **lazy loading** para pages
- Configurar **PWA** para uso offline (futuro)
- Usar **TypeScript strict mode**

---

**🎯 Objetivo**: Criar uma interface intuitiva, responsiva e eficiente que atenda às necessidades tanto de administradores quanto de solicitantes, mantendo a simplicidade e usabilidade como prioridades principais.
