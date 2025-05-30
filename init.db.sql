-- Configurações iniciais do PostgreSQL
\echo 'Iniciando configuração do banco de dados...'

-- Configurar encoding
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;

-- Configurar timezone
SET timezone = 'UTC';

-- Criar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Log de sucesso
\echo 'Banco de dados configurado com sucesso!'
