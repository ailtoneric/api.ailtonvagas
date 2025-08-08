# 🗄️ Configuração do Banco de Dados MySQL

## 🚀 Método Rápido (Recomendado)

Execute o script automático:

```bash
./setup-database.sh
```

## 📋 Método Manual

### 1. Verificar se o MySQL está instalado

**macOS:**
```bash
# Verificar se está instalado
mysql --version

# Se não estiver instalado, instale com Homebrew
brew install mysql

# Iniciar o MySQL
brew services start mysql
```

**Ubuntu/Debian:**
```bash
# Verificar se está instalado
mysql --version

# Se não estiver instalado
sudo apt-get update
sudo apt-get install mysql-server

# Iniciar o MySQL
sudo systemctl start mysql
sudo systemctl enable mysql
```

**Windows:**
- Baixe o MySQL Installer do site oficial
- Execute o instalador e siga as instruções
- Inicie o MySQL Service

### 2. Conectar ao MySQL

```bash
# Sem senha (se configurado assim)
mysql -u root

# Com senha
mysql -u root -p
```

### 3. Criar o banco de dados

Execute os seguintes comandos no MySQL:

```sql
-- Criar banco de dados
CREATE DATABASE ailtonvagas_db;

-- Verificar se foi criado
SHOW DATABASES;

-- Usar o banco de dados
USE ailtonvagas_db;

-- Criar tabela de usuários
CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Verificar se a tabela foi criada
SHOW TABLES;

-- Ver a estrutura da tabela
DESCRIBE usuarios;
```

### 4. Usar o arquivo SQL

Alternativamente, você pode usar o arquivo `database.sql`:

```bash
# Sem senha
mysql -u root < database.sql

# Com senha
mysql -u root -p < database.sql
```

## 🔧 Configuração das Variáveis de Ambiente

Crie o arquivo `.env` baseado no `env.example`:

```bash
cp env.example .env
```

Edite o arquivo `.env` com suas configurações:

```env
# Configurações do Banco de Dados MySQL
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_aqui
DB_NAME=ailtonvagas_db
DB_PORT=3306
```

## 🧪 Testando a Conexão

### 1. Teste manual no MySQL

```bash
mysql -u root -p
```

```sql
USE ailtonvagas_db;
SHOW TABLES;
SELECT * FROM usuarios;
```

### 2. Teste via API

Após configurar o `.env`, inicie a API:

```bash
npm run dev
```

Acesse: http://localhost:3000

### 3. Teste automático

```bash
node test-api.js
```

## 🚨 Solução de Problemas

### Erro: "Access denied for user 'root'@'localhost'"

**Solução 1 - Resetar senha do root:**
```bash
# Parar MySQL
sudo systemctl stop mysql

# Iniciar em modo seguro
sudo mysqld_safe --skip-grant-tables &

# Conectar sem senha
mysql -u root

# Resetar senha
USE mysql;
UPDATE user SET authentication_string=PASSWORD('nova_senha') WHERE User='root';
FLUSH PRIVILEGES;
EXIT;

# Parar MySQL seguro
sudo killall mysqld

# Reiniciar MySQL normal
sudo systemctl start mysql
```

**Solução 2 - Criar novo usuário:**
```sql
CREATE USER 'ailton'@'localhost' IDENTIFIED BY 'sua_senha';
GRANT ALL PRIVILEGES ON ailtonvagas_db.* TO 'ailton'@'localhost';
FLUSH PRIVILEGES;
```

### Erro: "Can't connect to MySQL server"

1. **Verificar se o MySQL está rodando:**
   ```bash
   # macOS
   brew services list | grep mysql
   
   # Linux
   sudo systemctl status mysql
   ```

2. **Iniciar o MySQL:**
   ```bash
   # macOS
   brew services start mysql
   
   # Linux
   sudo systemctl start mysql
   ```

### Erro: "Database doesn't exist"

Execute o script de criação:

```bash
mysql -u root -p < database.sql
```

Ou crie manualmente:

```sql
CREATE DATABASE ailtonvagas_db;
USE ailtonvagas_db;
```

## 📊 Verificando a Configuração

### 1. Listar bancos de dados
```sql
SHOW DATABASES;
```

### 2. Verificar tabelas
```sql
USE ailtonvagas_db;
SHOW TABLES;
```

### 3. Verificar estrutura da tabela
```sql
DESCRIBE usuarios;
```

### 4. Testar inserção
```sql
INSERT INTO usuarios (nome, email, senha) VALUES ('Teste', 'teste@email.com', 'hash_senha');
SELECT * FROM usuarios;
```

## ✅ Checklist de Configuração

- [ ] MySQL instalado e rodando
- [ ] Banco de dados `ailtonvagas_db` criado
- [ ] Tabela `usuarios` criada
- [ ] Arquivo `.env` configurado
- [ ] API conecta ao banco sem erros
- [ ] Teste de registro de usuário funciona

## 🎯 Próximos Passos

Após configurar o banco de dados:

1. **Iniciar a API:**
   ```bash
   npm run dev
   ```

2. **Testar os endpoints:**
   ```bash
   node test-api.js
   ```

3. **Acessar a documentação:**
   - http://localhost:3000 (health check)
   - Veja o README.md para documentação completa

---

💡 **Dica:** Se você não tem o MySQL instalado, considere usar Docker:

```bash
docker run --name mysql-ailtonvagas -e MYSQL_ROOT_PASSWORD=sua_senha -e MYSQL_DATABASE=ailtonvagas_db -p 3306:3306 -d mysql:8.0
```
