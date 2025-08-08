const jwt = require('jsonwebtoken');
require('dotenv').config();

// Middleware para verificar token JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Token de acesso não fornecido',
      error: 'TOKEN_MISSING'
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({
        success: false,
        message: 'Token inválido ou expirado',
        error: 'TOKEN_INVALID'
      });
    }

    req.user = user;
    next();
  });
};

// Middleware para verificar se o usuário é admin (opcional)
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'Acesso negado. Permissão de administrador necessária.',
      error: 'INSUFFICIENT_PERMISSIONS'
    });
  }
};

module.exports = {
  authenticateToken,
  isAdmin
};
