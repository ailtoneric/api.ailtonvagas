# API Ailton Vagas

API RESTful desenvolvida com Node.js, Express e MySQL, incluindo autenticação JWT e criptografia de senhas.

## 🚀 Funcionalidades

- ✅ Autenticação JWT
- ✅ Criptografia de senhas com bcrypt
- ✅ CRUD completo de usuários
- ✅ Middleware de proteção de rotas
- ✅ Validação de dados
- ✅ Rate limiting
- ✅ CORS configurado
- ✅ Tratamento de erros padronizado

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- MySQL (versão 5.7 ou superior)
- npm ou yarn

## 🛠️ Instalação

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd api.ailtonvagas
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp env.example .env
```

Edite o arquivo `.env` com suas configurações:
```env
# Configurações do Servidor
PORT=3000
NODE_ENV=development

# Configurações do Banco de Dados MySQL
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_aqui
DB_NAME=ailtonvagas_db
DB_PORT=3306

# Configurações JWT
JWT_SECRET=sua_chave_secreta_muito_segura_aqui
JWT_EXPIRES_IN=24h

# Configurações de Segurança
BCRYPT_ROUNDS=12
```

4. **Configure o banco de dados MySQL**
```sql
CREATE DATABASE ailtonvagas_db;
```

5. **Inicie o servidor**
```bash
# Desenvolvimento (com nodemon)
npm run dev

# Produção
npm start
```

## 📡 Endpoints da API

### 🔐 Autenticação

#### POST /auth/register
Registra um novo usuário.

**Body:**
```json
{
  "nome": "João Silva",
  "email": "joao@email.com",
  "senha": "123456"
}
```

**Resposta:**
```json
{
  "success": true,
  "message": "Usuário registrado com sucesso!",
  "data": {
    "user": {
      "id": 1,
      "nome": "João Silva",
      "email": "joao@email.com",
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### POST /auth/login
Faz login do usuário.

**Body:**
```json
{
  "email": "joao@email.com",
  "senha": "123456"
}
```

**Resposta:**
```json
{
  "success": true,
  "message": "Login realizado com sucesso!",
  "data": {
    "user": {
      "id": 1,
      "nome": "João Silva",
      "email": "joao@email.com",
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### GET /auth/me
Verifica o token e retorna dados do usuário logado.

**Headers:**
```
Authorization: Bearer <token>
```

### 👥 Usuários (Rotas Protegidas)

#### GET /usuarios
Lista todos os usuários.

**Headers:**
```
Authorization: Bearer <token>
```

**Resposta:**
```json
{
  "success": true,
  "message": "Usuários listados com sucesso!",
  "data": {
    "usuarios": [
      {
        "id": 1,
        "nome": "João Silva",
        "email": "joao@email.com",
        "created_at": "2024-01-01T00:00:00.000Z"
      }
    ],
    "total": 1
  }
}
```

#### GET /usuarios/:id
Busca um usuário específico por ID.

#### PUT /usuarios/:id
Atualiza dados de um usuário.

**Body:**
```json
{
  "nome": "João Silva Atualizado",
  "email": "joao.novo@email.com"
}
```

#### DELETE /usuarios/:id
Remove um usuário.

## 🔒 Segurança

- **JWT**: Tokens com expiração configurável
- **bcrypt**: Senhas criptografadas com salt rounds configuráveis
- **Helmet**: Headers de segurança
- **Rate Limiting**: Proteção contra ataques de força bruta
- **CORS**: Configuração de origens permitidas
- **Validação**: Middleware para validar dados de entrada

## 📁 Estrutura do Projeto

```
api.ailtonvagas/
├── config/
│   └── database.js          # Configuração do MySQL
├── controllers/
│   ├── authController.js     # Controller de autenticação
│   └── usuarioController.js  # Controller de usuários
├── middleware/
│   ├── auth.js              # Middleware de autenticação JWT
│   └── validation.js        # Middleware de validação
├── models/
│   └── Usuario.js           # Modelo de usuário
├── routes/
│   ├── authRoutes.js        # Rotas de autenticação
│   └── usuarioRoutes.js     # Rotas de usuários
├── .env                     # Variáveis de ambiente
├── .gitignore
├── package.json
├── README.md
└── server.js                # Arquivo principal
```

## 🧪 Testando a API

### Usando cURL

1. **Registrar usuário:**
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "email": "joao@email.com",
    "senha": "123456"
  }'
```

2. **Fazer login:**
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@email.com",
    "senha": "123456"
  }'
```

3. **Listar usuários (com token):**
```bash
curl -X GET http://localhost:3000/usuarios \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

### Usando Postman

1. Importe as seguintes requisições:
   - POST `/auth/register`
   - POST `/auth/login`
   - GET `/usuarios` (com header Authorization)

## 🚨 Tratamento de Erros

A API retorna respostas padronizadas com:

- **success**: boolean indicando sucesso/falha
- **message**: mensagem descritiva
- **error**: código do erro (quando aplicável)
- **data**: dados da resposta (quando aplicável)

**Exemplos de erros:**

```json
{
  "success": false,
  "message": "Email já está em uso",
  "error": "EMAIL_ALREADY_EXISTS"
}
```

```json
{
  "success": false,
  "message": "Token de acesso não fornecido",
  "error": "TOKEN_MISSING"
}
```

## 🔧 Configurações

### Variáveis de Ambiente

- `PORT`: Porta do servidor (padrão: 3000)
- `NODE_ENV`: Ambiente (development/production)
- `DB_HOST`: Host do MySQL
- `DB_USER`: Usuário do MySQL
- `DB_PASSWORD`: Senha do MySQL
- `DB_NAME`: Nome do banco de dados
- `DB_PORT`: Porta do MySQL (padrão: 3306)
- `JWT_SECRET`: Chave secreta para JWT
- `JWT_EXPIRES_IN`: Tempo de expiração do token
- `BCRYPT_ROUNDS`: Rounds de criptografia bcrypt

## 📝 Scripts Disponíveis

- `npm start`: Inicia o servidor em produção
- `npm run dev`: Inicia o servidor em desenvolvimento (com nodemon)

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

**Ailton** - [GitHub](https://github.com/seu-usuario)

---

⭐ Se este projeto te ajudou, considere dar uma estrela!
