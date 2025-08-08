# 🗄️ Configuração do Banco de Dados - Resumo

## 🚀 Opções Rápidas

### 1. Script Automático (Mais Fácil)
```bash
./setup-database.sh
```

### 2. Teste de Conexão
```bash
node test-database.js
```

### 3. Arquivo SQL
```bash
mysql -u root -p < database.sql
```

## 📋 Passo a Passo Detalhado

### 1. Verificar MySQL
```bash
mysql --version
```

### 2. Iniciar MySQL (se necessário)
```bash
# macOS
brew services start mysql

# Linux
sudo systemctl start mysql
```

### 3. Criar banco e tabela
```sql
CREATE DATABASE ailtonvagas_db;
USE ailtonvagas_db;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 4. Configurar .env
```bash
cp env.example .env
```

Editar `.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=ailtonvagas_db
DB_PORT=3306
```

## 🧪 Testes

### Teste de Conexão
```bash
node test-database.js
```

### Teste da API
```bash
npm run dev
node test-api.js
```

## 🚨 Problemas Comuns

### MySQL não conecta
```bash
# Verificar se está rodando
brew services list | grep mysql

# Iniciar
brew services start mysql
```

### Senha incorreta
```bash
# Resetar senha
mysql -u root
ALTER USER 'root'@'localhost' IDENTIFIED BY 'nova_senha';
FLUSH PRIVILEGES;
```

### Banco não existe
```sql
CREATE DATABASE ailtonvagas_db;
```

## ✅ Checklist Final

- [ ] MySQL instalado e rodando
- [ ] Banco `ailtonvagas_db` criado
- [ ] Tabela `usuarios` criada
- [ ] Arquivo `.env` configurado
- [ ] `node test-database.js` passa
- [ ] `npm run dev` funciona
- [ ] `node test-api.js` passa

---

🎯 **Pronto!** Agora você pode usar a API normalmente.
