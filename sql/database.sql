-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.chamados (
  id_chamado integer NOT NULL DEFAULT nextval('chamados_id_chamado_seq'::regclass),
  id_usuario_solicitante integer NOT NULL,
  titulo character varying NOT NULL,
  descricao text NOT NULL,
  categoria character varying NOT NULL CHECK (categoria::text = ANY (ARRAY['Wk Radar'::character varying::text, 'impressora'::character varying::text, 'internet'::character varying::text, 'outro'::character varying::text])),
  status character varying NOT NULL DEFAULT 'Aberto'::character varying CHECK (status::text = ANY (ARRAY['Aberto'::character varying::text, 'Em andamento'::character varying::text, 'Concluído'::character varying::text, 'Em atraso'::character varying::text])),
  prioridade character varying NOT NULL DEFAULT 'Média'::character varying CHECK (prioridade::text = ANY (ARRAY['Baixa'::character varying, 'Média'::character varying, 'Alta'::character varying, 'Urgente'::character varying]::text[])),
  data_abertura timestamp with time zone DEFAULT now(),
  data_fechamento timestamp with time zone,
  solucao text,
  CONSTRAINT chamados_pkey PRIMARY KEY (id_chamado),
  CONSTRAINT chamados_id_usuario_solicitante_fkey FOREIGN KEY (id_usuario_solicitante) REFERENCES public.usuarios(id_usuario)
);
CREATE TABLE public.usuarios (
  id_usuario integer NOT NULL DEFAULT nextval('usuarios_id_usuario_seq'::regclass),
  nome character varying NOT NULL,
  email character varying NOT NULL UNIQUE,
  departamento character varying,
  tipo_usuario character varying NOT NULL CHECK (tipo_usuario::text = ANY (ARRAY['solicitante'::character varying, 'admin'::character varying]::text[])),
  data_cadastro timestamp with time zone DEFAULT now(),
  senha character varying NOT NULL,
  CONSTRAINT usuarios_pkey PRIMARY KEY (id_usuario)
);