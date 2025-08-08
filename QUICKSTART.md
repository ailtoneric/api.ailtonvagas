# 🚀 Guia de Início Rápido - API Ailton Vagas

## ⚡ Configuração Rápida

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar banco de dados MySQL

**Opção A - Script automático (Recomendado):**
```bash
./setup-database.sh
```

**Opção B - Manual:**
```bash
# Execute no MySQL:
mysql -u root -p < database.sql
```

**Opção C - Teste de conexão:**
```bash
node test-database.js
```

### 3. Configurar variáveis de ambiente
```bash
cp env.example .env
# Edite o arquivo .env com suas configurações
```

### 4. Iniciar servidor
```bash
npm run dev
```

### 5. Testar a API
```bash
node test-api.js
```

## 📡 Endpoints Principais

### Autenticação
- `POST /auth/register` - Registrar usuário
- `POST /auth/login` - Fazer login
- `GET /auth/me` - Verificar token

### Usuários (Protegido)
- `GET /usuarios` - Listar todos os usuários
- `GET /usuarios/:id` - Buscar usuário por ID
- `PUT /usuarios/:id` - Atualizar usuário
- `DELETE /usuarios/:id` - Deletar usuário

## 🔑 Exemplo de Uso

### 1. Registrar usuário
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "email": "joao@email.com",
    "senha": "123456"
  }'
```

### 2. Fazer login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@email.com",
    "senha": "123456"
  }'
```

### 3. Acessar rota protegida
```bash
curl -X GET http://localhost:3000/usuarios \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

## 🛠️ Estrutura do Projeto

```
api.ailtonvagas/
├── config/database.js      # Configuração MySQL
├── controllers/            # Controllers da API
├── middleware/             # Middlewares (auth, validation)
├── models/                 # Modelos de dados
├── routes/                 # Rotas da API
├── server.js              # Servidor principal
├── test-api.js            # Script de testes
└── README.md              # Documentação completa
```

## 🔧 Configurações Importantes

### Variáveis de Ambiente (.env)
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=ailtonvagas_db
JWT_SECRET=sua_chave_secreta
```

### Scripts Disponíveis
- `npm start` - Produção
- `npm run dev` - Desenvolvimento
- `node test-api.js` - Executar testes

## 🚨 Solução de Problemas

### Erro de conexão com MySQL
- Verifique se o MySQL está rodando
- Confirme as credenciais no arquivo `.env`
- Execute `mysql -u root -p < database.sql`

### Erro de porta em uso
- Mude a porta no arquivo `.env`
- Ou mate o processo: `lsof -ti:3000 | xargs kill -9`

### Token inválido
- Verifique se está usando `Bearer` no header
- Confirme se o token não expirou
- Gere um novo token fazendo login

## 📚 Documentação Completa

Veja o arquivo `README.md` para documentação detalhada.

---

🎉 **API pronta para uso!** Acesse http://localhost:3000 para verificar se está funcionando.
