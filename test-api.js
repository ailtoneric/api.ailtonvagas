const axios = require('axios');

const API_BASE_URL = 'http://localhost:3000';

// Função para testar a API
async function testAPI() {
  console.log('🧪 Iniciando testes da API...\n');

  try {
    // Teste 1: Verificar se o servidor está rodando
    console.log('1️⃣ Testando se o servidor está rodando...');
    const healthCheck = await axios.get(`${API_BASE_URL}/`);
    console.log('✅ Servidor funcionando:', healthCheck.data.message);
    console.log('📋 Endpoints disponíveis:', healthCheck.data.endpoints);
    console.log('');

    // Teste 2: Registrar um novo usuário
    console.log('2️⃣ Testando registro de usuário...');
    const registerData = {
      nome: 'João Silva',
      email: 'joao@teste.com',
      senha: '123456'
    };

    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, registerData);
    console.log('✅ Usuário registrado com sucesso!');
    console.log('👤 ID do usuário:', registerResponse.data.data.user.id);
    console.log('🔑 Token gerado:', registerResponse.data.data.token.substring(0, 50) + '...');
    console.log('');

    const token = registerResponse.data.data.token;

    // Teste 3: Fazer login
    console.log('3️⃣ Testando login...');
    const loginData = {
      email: 'joao@teste.com',
      senha: '123456'
    };

    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, loginData);
    console.log('✅ Login realizado com sucesso!');
    console.log('👤 Usuário logado:', loginResponse.data.data.user.nome);
    console.log('');

    // Teste 4: Verificar token (rota protegida)
    console.log('4️⃣ Testando rota protegida /auth/me...');
    const meResponse = await axios.get(`${API_BASE_URL}/auth/me`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    console.log('✅ Token válido!');
    console.log('👤 Dados do usuário:', meResponse.data.data.user.nome);
    console.log('');

    // Teste 5: Listar todos os usuários (rota protegida)
    console.log('5️⃣ Testando listagem de usuários...');
    const usersResponse = await axios.get(`${API_BASE_URL}/usuarios`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    console.log('✅ Usuários listados com sucesso!');
    console.log('📊 Total de usuários:', usersResponse.data.data.total);
    console.log('👥 Usuários:', usersResponse.data.data.usuarios.map(u => u.nome));
    console.log('');

    // Teste 6: Testar acesso sem token (deve falhar)
    console.log('6️⃣ Testando acesso sem token (deve falhar)...');
    try {
      await axios.get(`${API_BASE_URL}/usuarios`);
    } catch (error) {
      console.log('✅ Acesso negado corretamente!');
      console.log('🚫 Erro:', error.response.data.message);
    }
    console.log('');

    // Teste 7: Testar login com senha incorreta (deve falhar)
    console.log('7️⃣ Testando login com senha incorreta...');
    try {
      await axios.post(`${API_BASE_URL}/auth/login`, {
        email: 'joao@teste.com',
        senha: 'senha_errada'
      });
    } catch (error) {
      console.log('✅ Login negado corretamente!');
      console.log('🚫 Erro:', error.response.data.message);
    }
    console.log('');

    console.log('🎉 Todos os testes passaram com sucesso!');
    console.log('🚀 API está funcionando perfeitamente!');

  } catch (error) {
    console.error('❌ Erro durante os testes:', error.message);
    if (error.response) {
      console.error('📄 Resposta do servidor:', error.response.data);
    }
  }
}

// Executar testes se o arquivo for executado diretamente
if (require.main === module) {
  testAPI();
}

module.exports = { testAPI };
