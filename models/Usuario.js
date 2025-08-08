const { pool } = require('../config/database');
const bcrypt = require('bcryptjs');

class Usuario {
  // Criar novo usuário
  static async criar(nome, email, senha) {
    try {
      // Verificar se o email já existe
      const [existingUsers] = await pool.execute(
        'SELECT id FROM usuarios WHERE email = ?',
        [email]
      );

      if (existingUsers.length > 0) {
        throw new Error('Email já está em uso');
      }

      // Criptografar a senha
      const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
      const senhaHash = await bcrypt.hash(senha, saltRounds);

      // Inserir novo usuário
      const [result] = await pool.execute(
        'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
        [nome, email, senhaHash]
      );

      return {
        id: result.insertId,
        nome,
        email,
        created_at: new Date()
      };
    } catch (error) {
      throw error;
    }
  }

  // Buscar usuário por email
  static async buscarPorEmail(email) {
    try {
      const [users] = await pool.execute(
        'SELECT id, nome, email, senha, created_at FROM usuarios WHERE email = ?',
        [email]
      );

      return users.length > 0 ? users[0] : null;
    } catch (error) {
      throw error;
    }
  }

  // Buscar usuário por ID
  static async buscarPorId(id) {
    try {
      const [users] = await pool.execute(
        'SELECT id, nome, email, created_at FROM usuarios WHERE id = ?',
        [id]
      );

      return users.length > 0 ? users[0] : null;
    } catch (error) {
      throw error;
    }
  }

  // Listar todos os usuários (sem senha)
  static async listarTodos() {
    try {
      const [users] = await pool.execute(
        'SELECT id, nome, email, created_at FROM usuarios ORDER BY created_at DESC'
      );

      return users;
    } catch (error) {
      throw error;
    }
  }

  // Verificar senha
  static async verificarSenha(senha, senhaHash) {
    return await bcrypt.compare(senha, senhaHash);
  }

  // Atualizar usuário
  static async atualizar(id, dados) {
    try {
      const { nome, email } = dados;
      const [result] = await pool.execute(
        'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
        [nome, email, id]
      );

      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  // Deletar usuário
  static async deletar(id) {
    try {
      const [result] = await pool.execute(
        'DELETE FROM usuarios WHERE id = ?',
        [id]
      );

      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Usuario;
