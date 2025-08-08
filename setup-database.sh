#!/bin/bash

echo "🗄️  Configurando banco de dados MySQL para API Ailton Vagas"
echo "=================================================="

# Verificar se o MySQL está instalado
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL não está instalado. Por favor, instale o MySQL primeiro."
    echo "📦 Para macOS: brew install mysql"
    echo "📦 Para Ubuntu/Debian: sudo apt-get install mysql-server"
    exit 1
fi

echo "✅ MySQL encontrado!"

# Verificar se o MySQL está rodando
if ! mysqladmin ping -h localhost -u root --silent; then
    echo "⚠️  MySQL não está rodando. Tentando iniciar..."
    
    # Tentar iniciar o MySQL (macOS)
    if [[ "$OSTYPE" == "darwin"* ]]; then
        brew services start mysql
    else
        sudo systemctl start mysql
    fi
    
    # Aguardar um pouco
    sleep 3
    
    if ! mysqladmin ping -h localhost -u root --silent; then
        echo "❌ Não foi possível conectar ao MySQL. Verifique se está rodando."
        echo "💡 Para iniciar manualmente:"
        echo "   macOS: brew services start mysql"
        echo "   Linux: sudo systemctl start mysql"
        exit 1
    fi
fi

echo "✅ MySQL está rodando!"

# Criar arquivo SQL temporário
cat > temp_setup.sql << 'EOF'
-- Script de configuração do banco de dados
-- API Ailton Vagas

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

-- Verificar se a tabela foi criada
SELECT 'Tabela usuarios criada com sucesso!' as status;

-- Mostrar estrutura da tabela
DESCRIBE usuarios;

-- Mostrar bancos de dados
SHOW DATABASES;

-- Mostrar tabelas no banco ailtonvagas_db
USE ailtonvagas_db;
SHOW TABLES;
EOF

echo "📝 Executando script de configuração..."

# Tentar executar sem senha primeiro
if mysql -u root < temp_setup.sql 2>/dev/null; then
    echo "✅ Banco de dados configurado com sucesso!"
else
    echo "🔐 MySQL requer senha. Por favor, digite sua senha do MySQL:"
    mysql -u root -p < temp_setup.sql
fi

# Limpar arquivo temporário
rm temp_setup.sql

echo ""
echo "🎉 Configuração do banco de dados concluída!"
echo "📊 Banco de dados: ailtonvagas_db"
echo "👥 Tabela: usuarios"
echo ""
echo "💡 Para verificar manualmente:"
echo "   mysql -u root -p"
echo "   USE ailtonvagas_db;"
echo "   SHOW TABLES;"
echo "   DESCRIBE usuarios;"
