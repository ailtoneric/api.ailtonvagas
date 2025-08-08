const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const { validateRegister, validateLogin } = require('../middleware/validation');
const { authenticateToken } = require('../middleware/auth');

// POST /register - Registrar novo usuário
router.post('/register', validateRegister, AuthController.register);

// POST /login - Login do usuário
router.post('/login', validateLogin, AuthController.login);

// GET /me - Verificar token (rota protegida de teste)
router.get('/me', authenticateToken, AuthController.me);

module.exports = router;
