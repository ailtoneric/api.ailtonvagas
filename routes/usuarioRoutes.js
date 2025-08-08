const express = require('express');
const router = express.Router();
const UsuarioController = require('../controllers/usuarioController');
const { authenticateToken } = require('../middleware/auth');

// Todas as rotas de usuários são protegidas
router.use(authenticateToken);

// GET /usuarios - Listar todos os usuários
router.get('/', UsuarioController.listarTodos);

// GET /usuarios/:id - Buscar usuário por ID
router.get('/:id', UsuarioController.buscarPorId);

// PUT /usuarios/:id - Atualizar usuário
router.put('/:id', UsuarioController.atualizar);

// DELETE /usuarios/:id - Deletar usuário
router.delete('/:id', UsuarioController.deletar);

module.exports = router;
