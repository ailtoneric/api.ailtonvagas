// Middleware para validar dados de registro
const validateRegister = (req, res, next) => {
  const { nome, email, senha } = req.body;

  // Validar se todos os campos estão presentes
  if (!nome || !email || !senha) {
    return res.status(400).json({
      success: false,
      message: 'Todos os campos são obrigatórios',
      error: 'MISSING_FIELDS',
      required: ['nome', 'email', 'senha']
    });
  }

  // Validar formato do email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Formato de email inválido',
      error: 'INVALID_EMAIL'
    });
  }

  // Validar tamanho da senha
  if (senha.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'A senha deve ter pelo menos 6 caracteres',
      error: 'WEAK_PASSWORD'
    });
  }

  // Validar tamanho do nome
  if (nome.length < 2) {
    return res.status(400).json({
      success: false,
      message: 'O nome deve ter pelo menos 2 caracteres',
      error: 'INVALID_NAME'
    });
  }

  next();
};

// Middleware para validar dados de login
const validateLogin = (req, res, next) => {
  const { email, senha } = req.body;

  // Validar se todos os campos estão presentes
  if (!email || !senha) {
    return res.status(400).json({
      success: false,
      message: 'Email e senha são obrigatórios',
      error: 'MISSING_FIELDS',
      required: ['email', 'senha']
    });
  }

  // Validar formato do email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Formato de email inválido',
      error: 'INVALID_EMAIL'
    });
  }

  next();
};

module.exports = {
  validateRegister,
  validateLogin
};
