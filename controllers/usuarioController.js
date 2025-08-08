const Usuario = require('../models/Usuario');

class UsuarioController {
  // Listar todos os usuários
  static async listarTodos(req, res) {
    try {
      const usuarios = await Usuario.listarTodos();

      res.status(200).json({
        success: true,
        message: 'Usuários listados com sucesso!',
        data: {
          usuarios,
          total: usuarios.length
        }
      });

    } catch (error) {
      console.error('Erro ao listar usuários:', error);

      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: 'INTERNAL_SERVER_ERROR'
      });
    }
  }

  // Buscar usuário por ID
  static async buscarPorId(req, res) {
    try {
      const { id } = req.params;
      const usuario = await Usuario.buscarPorId(id);

      if (!usuario) {
        return res.status(404).json({
          success: false,
          message: 'Usuário não encontrado',
          error: 'USER_NOT_FOUND'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Usuário encontrado com sucesso!',
        data: {
          usuario
        }
      });

    } catch (error) {
      console.error('Erro ao buscar usuário:', error);

      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: 'INTERNAL_SERVER_ERROR'
      });
    }
  }

  // Atualizar usuário
  static async atualizar(req, res) {
    try {
      const { id } = req.params;
      const { nome, email } = req.body;

      // Verificar se o usuário existe
      const usuarioExistente = await Usuario.buscarPorId(id);
      if (!usuarioExistente) {
        return res.status(404).json({
          success: false,
          message: 'Usuário não encontrado',
          error: 'USER_NOT_FOUND'
        });
      }

      // Atualizar usuário
      const atualizado = await Usuario.atualizar(id, { nome, email });

      if (!atualizado) {
        return res.status(400).json({
          success: false,
          message: 'Erro ao atualizar usuário',
          error: 'UPDATE_FAILED'
        });
      }

      // Buscar usuário atualizado
      const usuarioAtualizado = await Usuario.buscarPorId(id);

      res.status(200).json({
        success: true,
        message: 'Usuário atualizado com sucesso!',
        data: {
          usuario: usuarioAtualizado
        }
      });

    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);

      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: 'INTERNAL_SERVER_ERROR'
      });
    }
  }

  // Deletar usuário
  static async deletar(req, res) {
    try {
      const { id } = req.params;

      // Verificar se o usuário existe
      const usuarioExistente = await Usuario.buscarPorId(id);
      if (!usuarioExistente) {
        return res.status(404).json({
          success: false,
          message: 'Usuário não encontrado',
          error: 'USER_NOT_FOUND'
        });
      }

      // Deletar usuário
      const deletado = await Usuario.deletar(id);

      if (!deletado) {
        return res.status(400).json({
          success: false,
          message: 'Erro ao deletar usuário',
          error: 'DELETE_FAILED'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Usuário deletado com sucesso!',
        data: {
          id: parseInt(id)
        }
      });

    } catch (error) {
      console.error('Erro ao deletar usuário:', error);

      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: 'INTERNAL_SERVER_ERROR'
      });
    }
  }
}

module.exports = UsuarioController;
