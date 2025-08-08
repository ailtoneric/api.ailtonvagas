-- Script para criar o banco de dados da API Ailton Vagas
-- Execute este script no seu MySQL para configurar o banco

-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS ailtonvagas_db;

-- Usar o banco de dados
USE ailtonvagas_db;

-- Criar tabela de usuários
CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Inserir alguns usuários de exemplo (senhas: 123456)
INSERT INTO usuarios (nome, email, senha) VALUES
('João Silva', 'joao@exemplo.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8KqKqKq'),
('Maria Santos', 'maria@exemplo.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8KqKqKq'),
('Pedro Oliveira', 'pedro@exemplo.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8KqKqKq')
ON DUPLICATE KEY UPDATE nome = VALUES(nome);

-- Verificar se a tabela foi criada
SELECT 'Tabela usuarios criada com sucesso!' as status;

-- Mostrar estrutura da tabela
DESCRIBE usuarios;

-- Mostrar usuários de exemplo
SELECT id, nome, email, created_at FROM usuarios;
