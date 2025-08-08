const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

class AuthController {
  // Registrar novo usuário
  static async register(req, res) {
    try {
      const { nome, email, senha } = req.body;

      // Criar novo usuário
      const novoUsuario = await Usuario.criar(nome, email, senha);

      // Gerar token JWT
      const token = jwt.sign(
        { 
          id: novoUsuario.id, 
          email: novoUsuario.email,
          nome: novoUsuario.nome
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
      );

      res.status(201).json({
        success: true,
        message: 'Usuário registrado com sucesso!',
        data: {
          user: {
            id: novoUsuario.id,
            nome: novoUsuario.nome,
            email: novoUsuario.email,
            created_at: novoUsuario.created_at
          },
          token
        }
      });

    } catch (error) {
      console.error('Erro no registro:', error);

      if (error.message === 'Email já está em uso') {
        return res.status(409).json({
          success: false,
          message: 'Email já está em uso',
          error: 'EMAIL_ALREADY_EXISTS'
        });
      }

      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: 'INTERNAL_SERVER_ERROR'
      });
    }
  }

  // Login do usuário
  static async login(req, res) {
    try {
      const { email, senha } = req.body;

      // Buscar usuário por email
      const usuario = await Usuario.buscarPorEmail(email);

      if (!usuario) {
        return res.status(401).json({
          success: false,
          message: 'Email ou senha incorretos',
          error: 'INVALID_CREDENTIALS'
        });
      }

      // Verificar senha
      const senhaValida = await Usuario.verificarSenha(senha, usuario.senha);

      if (!senhaValida) {
        return res.status(401).json({
          success: false,
          message: 'Email ou senha incorretos',
          error: 'INVALID_CREDENTIALS'
        });
      }

      // Gerar token JWT
      const token = jwt.sign(
        { 
          id: usuario.id, 
          email: usuario.email,
          nome: usuario.nome
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
      );

      res.status(200).json({
        success: true,
        message: 'Login realizado com sucesso!',
        data: {
          user: {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            created_at: usuario.created_at
          },
          token
        }
      });

    } catch (error) {
      console.error('Erro no login:', error);

      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: 'INTERNAL_SERVER_ERROR'
      });
    }
  }

  // Verificar token (rota protegida de teste)
  static async me(req, res) {
    try {
      const usuario = await Usuario.buscarPorId(req.user.id);

      if (!usuario) {
        return res.status(404).json({
          success: false,
          message: 'Usuário não encontrado',
          error: 'USER_NOT_FOUND'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Token válido',
        data: {
          user: usuario
        }
      });

    } catch (error) {
      console.error('Erro ao verificar token:', error);

      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: 'INTERNAL_SERVER_ERROR'
      });
    }
  }
}

module.exports = AuthController;
