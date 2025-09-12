# Sistema de Chamados Técnicos - API Backend

API completa para gerenciamento de chamados técnicos com sistema de autenticação baseado em roles.

## 🚀 Tecnologias

- **Express.js** - Framework web para Node.js
- **TypeScript** - Superset tipado do JavaScript
- **JWT** - Autenticação com tokens
- **bcryptjs** - Hash de senhas
- **Supabase** - Banco de dados PostgreSQL
- **Swagger** - Documentação da API
- **CORS** - Middleware para Cross-Origin Resource Sharing

## 📁 Estrutura do Projeto

```
src/
├── config/          # Configurações (Supabase, Swagger)
├── controllers/     # Controladores das rotas
├── middlewares/     # Middlewares de autenticação e autorização
├── routes/          # Definição das rotas
├── scripts/         # Scripts utilitários
├── app.ts           # Configuração do Express
└── index.ts         # Ponto de entrada da aplicação
```

## 🔐 Sistema de Autenticação

### Tipos de Usuário:
- **Admin** - Administrador único do sistema
- **Solicitante** - Usuários que abrem chamados

### Fluxo de Autenticação:
1. Login com email e senha → Recebe token JWT
2. Token deve ser enviado no header `Authorization: Bearer {token}`
3. Admin tem acesso completo ao sistema
4. Solicitantes podem abrir e acompanhar chamados

## ⚙️ Instalação e Configuração

### 1. Instalar dependências:
```bash
npm install
```

### 2. Configurar variáveis de ambiente:
Copie `.env.example` para `.env` e configure:

```env
# Servidor
PORT=3000
NODE_ENV=development
CORS_ORIGIN=*

# JWT
JWT_SECRET=sistema-chamados-jwt-secret-super-seguro-2025
JWT_EXPIRES_IN=24h

# Supabase
SUPABASE_URL=sua-url-do-supabase
SUPABASE_ANON_KEY=sua-chave-anonima-do-supabase
```

### 3. Executar em modo de desenvolvimento:
```bash
npm run dev
```

## 📋 Scripts Disponíveis

- `npm run dev` - Executa em modo de desenvolvimento com hot reload
- `npm run build` - Compila o TypeScript para JavaScript
- `npm run start` - Executa a versão compilada
- `npm run clean` - Remove a pasta dist

## 🛣️ Endpoints da API

### **Autenticação**
- `POST /api/auth/login` - Login com email e senha
- `GET /api/auth/me` - Dados do usuário autenticado

### **Usuários** (Apenas Admin)
- `GET /api/users` - Listar todos os usuários
- `GET /api/users/:id` - Buscar usuário por ID
- `POST /api/users` - Criar novo usuário (apenas solicitantes)
- `PUT /api/users/:id` - Atualizar usuário
- `DELETE /api/users/:id` - Remover usuário

### **Chamados**
- `GET /api/chamados` - Listar chamados **(apenas admin)**
- `GET /api/chamados/:id` - Buscar chamado por ID **(apenas admin)**
- `POST /api/chamados` - Criar novo chamado **(solicitantes e admin)**
- `PUT /api/chamados/:id/status` - Atualizar status do chamado **(apenas admin)**
- `DELETE /api/chamados/:id` - Deletar chamado **(apenas admin)**

### **Configurações** (apenas admin)
- `GET /api/config/setores` - Listar setores disponíveis
- `GET /api/config/categorias` - Listar categorias de chamados
- `GET /api/config/prioridades` - Listar prioridades
- `GET /api/config/status` - Listar status de chamados
- `GET /api/config` - Obter todas as configurações

### **Sistema**
- `GET /api/test` - Rota de teste com informações detalhadas
- `GET /api/ok` - Rota de teste simples
- `GET /` - Informações gerais da API

## 📚 Documentação

Acesse a documentação interativa Swagger em:
```
http://localhost:3000/api-docs
```

## 🎯 Fluxo de Trabalho

### **Para Solicitantes:**
1. Receber credenciais do administrador
2. Fazer login na API
3. **Criar chamados técnicos** (única ação permitida)
4. Não podem ver chamados de outros usuários

### **Para o Administrador:**
1. Fazer login com as credenciais criadas no Supabase
2. Criar novos usuários solicitantes
3. Visualizar todos os chamados
4. Alterar status dos chamados:
   - **Aberto** → **Em andamento** → **Concluído**
   - Ou marcar como **Em atraso**
5. Adicionar soluções aos chamados concluídos

## 🔧 Características do Sistema

- ✅ **Admin Único** - Apenas um administrador no sistema
- ✅ **Sem Atribuição** - Admin resolve chamados diretamente
- ✅ **Status Simplificado** - Fluxo linear de status
- ✅ **Autenticação JWT** - Tokens seguros com expiração
- ✅ **Senhas Criptografadas** - Hash bcrypt com salt
- ✅ **Documentação Swagger** - API totalmente documentada
- ✅ **TypeScript** - Tipagem estática para maior segurança
- ✅ **Path Mapping** - Imports limpos com aliases

## 🧪 Testando a API

Use o arquivo `api-examples.http` com exemplos práticos de todas as rotas, ou importe para Postman/Insomnia.

### Exemplo de Login:
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@sistema.com","senha":"Admin@123456"}'
```

## 🛡️ Segurança

- Senhas com hash bcrypt (10 salt rounds)
- Tokens JWT com expiração configurável
- Middleware de autenticação em rotas protegidas
- Validação de tipos de usuário
- Prevenção de criação de admins via API

---

**Desenvolvido com ❤️ usando Node.js, TypeScript e Supabase**