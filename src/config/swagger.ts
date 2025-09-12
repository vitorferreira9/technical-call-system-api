import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Sistema de Chamados Técnicos API',
      version: '1.0.0',
      description: `
        API completa para gerenciamento de chamados técnicos com sistema de autenticação baseado em roles.
        
        ## Funcionalidades
        - **Autenticação JWT** - Login seguro com tokens
        - **Controle de Acesso** - Roles de Admin e Solicitante
        - **Gerenciamento de Usuários** - CRUD completo (apenas admins)
        - **Sistema de Chamados** - Abertura, acompanhamento e resolução
        - **Status e Prioridades** - Controle de fluxo simplificado
        
        ## Fluxo de Autenticação
        1. **Login** com email e senha → Recebe token JWT
        2. **Token** deve ser enviado no header Authorization: Bearer {token}
        3. **Admins** têm acesso completo ao sistema
        4. **Solicitantes** podem abrir e acompanhar chamados
        
         ## Fluxo de Chamados
         1. **Solicitante** faz login e abre um chamado
         2. **Admin único** visualiza todos os chamados
         3. **Admin** pode alterar status: Aberto → Em andamento → Concluído (ou Em atraso)
         4. **Sem atribuição** - Admin resolve diretamente
         
         ## Admin Único
         - Apenas **um administrador** no sistema
         - **Admin não pode ser criado via API**
         - Configurado via variáveis de ambiente
         - Apenas admin pode criar usuários solicitantes
      `,
      contact: {
        name: 'Suporte Técnico',
        email: 'admin@empresa.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
        description: 'Servidor de Desenvolvimento'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Token JWT obtido através do endpoint de login'
        }
      },
      schemas: {
        Usuario: {
          type: 'object',
          required: ['nome', 'email', 'tipo_usuario'],
          properties: {
            id_usuario: {
              type: 'integer',
              description: 'ID único do usuário',
              example: 1
            },
            nome: {
              type: 'string',
              description: 'Nome completo do usuário',
              example: 'João Silva'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email único do usuário',
              example: 'joao.silva@empresa.com'
            },
             departamento: {
               type: 'string',
               nullable: true,
               enum: ['TI', 'Vendas', 'Finanças'],
               description: 'Departamento do usuário',
               example: 'TI'
             },
            tipo_usuario: {
              type: 'string',
              enum: ['solicitante', 'admin'],
              description: 'Tipo de usuário no sistema (apenas solicitante pode ser criado via API)',
              example: 'solicitante'
            },
            data_cadastro: {
              type: 'string',
              format: 'date-time',
              description: 'Data de cadastro do usuário',
              example: '2024-01-15T10:30:00Z'
            }
          }
        },
        UsuarioInput: {
          type: 'object',
          required: ['nome', 'email', 'senha', 'tipo_usuario'],
          properties: {
            nome: {
              type: 'string',
              description: 'Nome completo do usuário',
              example: 'João Silva'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email único do usuário',
              example: 'joao.silva@empresa.com'
            },
            senha: {
              type: 'string',
              minLength: 6,
              description: 'Senha do usuário (mínimo 6 caracteres)',
              example: '123456'
            },
             departamento: {
               type: 'string',
               enum: ['TI', 'Vendas', 'Finanças'],
               description: 'Departamento do usuário (opcional)',
               example: 'TI'
             },
            tipo_usuario: {
              type: 'string',
              enum: ['solicitante', 'admin'],
              description: 'Tipo de usuário no sistema (apenas solicitante pode ser criado via API)',
              example: 'solicitante'
            }
          }
        },
        LoginInput: {
          type: 'object',
          required: ['email', 'senha'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              description: 'Email do usuário',
              example: 'admin@empresa.com'
            },
            senha: {
              type: 'string',
              description: 'Senha do usuário',
              example: '123456'
            }
          }
        },
        LoginResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            message: {
              type: 'string',
              example: 'Login realizado com sucesso'
            },
            data: {
              type: 'object',
              properties: {
                user: {
                  type: 'object',
                  properties: {
                    id_usuario: {
                      type: 'integer',
                      description: 'ID único do usuário',
                      example: 4
                    },
                    tipo_usuario: {
                      type: 'string',
                      enum: ['solicitante', 'admin'],
                      description: 'Tipo/role do usuário',
                      example: 'admin'
                    }
                  }
                },
                token: {
                  type: 'string',
                  description: 'Token JWT para autenticação',
                  example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
                }
              }
            }
          }
        },
        Chamado: {
          type: 'object',
          required: ['id_usuario_solicitante', 'titulo', 'descricao', 'categoria'],
          properties: {
            id_chamado: {
              type: 'integer',
              description: 'ID único do chamado',
              example: 1
            },
            id_usuario_solicitante: {
              type: 'integer',
              description: 'ID do usuário que abriu o chamado',
              example: 2
            },
            titulo: {
              type: 'string',
              description: 'Título/resumo do chamado',
              example: 'Problema com impressora'
            },
            descricao: {
              type: 'string',
              description: 'Descrição detalhada do problema',
              example: 'A impressora do setor não está funcionando corretamente'
            },
             categoria: {
               type: 'string',
               description: 'Categoria do chamado',
               example: 'Wk Radar',
               enum: ['Wk Radar', 'impressora', 'internet', 'outro']
             },
            status: {
              type: 'string',
              enum: ['Aberto', 'Em andamento', 'Concluído', 'Em atraso'],
              description: 'Status atual do chamado',
              example: 'Aberto'
            },
            prioridade: {
              type: 'string',
              enum: ['Baixa', 'Média', 'Alta', 'Urgente'],
              description: 'Prioridade do chamado',
              example: 'Média'
            },
            data_abertura: {
              type: 'string',
              format: 'date-time',
              description: 'Data de abertura do chamado',
              example: '2024-01-15T14:30:00Z'
            },
            data_fechamento: {
              type: 'string',
              format: 'date-time',
              nullable: true,
              description: 'Data de fechamento do chamado',
              example: '2024-01-16T09:15:00Z'
            },
            solucao: {
              type: 'string',
              nullable: true,
              description: 'Solução aplicada ao chamado',
              example: 'Problema resolvido substituindo o cartucho de tinta'
            },
             usuario_solicitante: {
               $ref: '#/components/schemas/Usuario'
             }
          }
        },
         ChamadoInput: {
           type: 'object',
           required: ['titulo', 'descricao', 'categoria'],
           properties: {
            titulo: {
              type: 'string',
              description: 'Título/resumo do chamado',
              example: 'Problema com impressora'
            },
            descricao: {
              type: 'string',
              description: 'Descrição detalhada do problema',
              example: 'A impressora do setor não está funcionando corretamente'
            },
             categoria: {
               type: 'string',
               enum: ['Wk Radar', 'impressora', 'internet', 'outro'],
               description: 'Categoria do chamado',
               example: 'Wk Radar'
             },
            prioridade: {
              type: 'string',
              enum: ['Baixa', 'Média', 'Alta', 'Urgente'],
              description: 'Prioridade do chamado (opcional, padrão: Média)',
              example: 'Média'
            }
          }
        },
        AtualizarStatusChamado: {
          type: 'object',
          required: ['status'],
          properties: {
            status: {
              type: 'string',
              enum: ['Aberto', 'Em andamento', 'Concluído', 'Em atraso'],
              description: 'Novo status do chamado',
              example: 'Em andamento'
            },
            solucao: {
              type: 'string',
              description: 'Solução aplicada (obrigatório quando status = Concluído)',
              example: 'Problema resolvido substituindo o cartucho de tinta'
            }
          }
        },
        ApiResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              description: 'Indica se a operação foi bem-sucedida'
            },
            message: {
              type: 'string',
              description: 'Mensagem descritiva da operação'
            },
            data: {
              description: 'Dados retornados pela operação'
            },
            total: {
              type: 'integer',
              description: 'Total de registros (para listagens)'
            },
            error: {
              type: 'string',
              description: 'Mensagem de erro (quando aplicável)'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            message: {
              type: 'string',
              example: 'Erro na operação'
            },
            error: {
              type: 'string',
              example: 'Detalhes do erro'
            }
          }
        }
      }
    },
    tags: [
      {
        name: 'Autenticação',
        description: 'Endpoints para login e gerenciamento de sessão'
      },
      {
        name: 'Usuários',
        description: 'Operações relacionadas ao gerenciamento de usuários (apenas admins)'
      },
      {
        name: 'Chamados',
        description: 'Operações relacionadas ao gerenciamento de chamados técnicos'
      },
      {
        name: 'Configurações',
        description: 'Endpoints para obter configurações do sistema (apenas admins)'
      },
      {
        name: 'Sistema',
        description: 'Endpoints de sistema e testes'
      }
    ]
  },
  apis: [
    './src/routes/*.ts',
    './src/controllers/*.ts'
  ]
};

const specs = swaggerJsdoc(options);

export { swaggerUi, specs };
