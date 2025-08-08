const { exec } = require('child_process');
const fs = require('fs');
require('dotenv').config();

console.log('🚀 Configuração Completa da API Ailton Vagas');
console.log('=============================================\n');

// Função para executar comandos
function executeCommand(command) {
  return new Promise((resolve, reject) => {
    console.log(`📝 Executando: ${command}`);
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.log(`❌ Erro: ${error.message}`);
        reject(error);
      } else {
        console.log(`✅ Sucesso: ${stdout.trim()}`);
        resolve(stdout);
      }
    });
  });
}

// Função para verificar se um arquivo existe
function fileExists(path) {
  return fs.existsSync(path);
}

async function setupComplete() {
  try {
    console.log('1️⃣ Verificando dependências...');
    
    // Verificar se node_modules existe
    if (!fileExists('node_modules')) {
      console.log('📦 Instalando dependências...');
      await executeCommand('npm install');
    } else {
      console.log('✅ Dependências já instaladas');
    }

    console.log('\n2️⃣ Verificando arquivo .env...');
    
    // Verificar se .env existe
    if (!fileExists('.env')) {
      console.log('📝 Criando arquivo .env...');
      await executeCommand('cp env.example .env');
    } else {
      console.log('✅ Arquivo .env já existe');
    }

    console.log('\n3️⃣ Verificando MySQL...');
    
    // Verificar se MySQL está instalado
    try {
      await executeCommand('mysql --version');
      console.log('✅ MySQL está instalado');
    } catch (error) {
      console.log('❌ MySQL não está instalado');
      console.log('💡 Instale o MySQL primeiro:');
      console.log('   macOS: brew install mysql');
      console.log('   Linux: sudo apt-get install mysql-server');
      return;
    }

    // Verificar se MySQL está rodando
    try {
      await executeCommand('mysqladmin ping -h localhost -u root --silent');
      console.log('✅ MySQL está rodando');
    } catch (error) {
      console.log('⚠️  MySQL não está rodando, tentando iniciar...');
      try {
        await executeCommand('brew services start mysql');
        console.log('✅ MySQL iniciado');
      } catch (error) {
        console.log('❌ Não foi possível iniciar o MySQL');
        console.log('💡 Inicie manualmente: brew services start mysql');
        return;
      }
    }

    console.log('\n4️⃣ Configurando banco de dados...');
    
    // Tentar criar o banco de dados
    try {
      await executeCommand('mysql -u root -e "CREATE DATABASE IF NOT EXISTS ailtonvagas_db"');
      console.log('✅ Banco de dados criado');
    } catch (error) {
      console.log('⚠️  Erro ao criar banco, tentando com senha...');
      try {
        await executeCommand('mysql -u root -proot -e "CREATE DATABASE IF NOT EXISTS ailtonvagas_db"');
        console.log('✅ Banco de dados criado (com senha)');
      } catch (error) {
        console.log('❌ Não foi possível criar o banco de dados');
        console.log('💡 Execute manualmente: ./setup-database.sh');
        return;
      }
    }

    console.log('\n5️⃣ Testando conexão com banco...');
    
    try {
      await executeCommand('node test-database.js');
      console.log('✅ Conexão com banco de dados OK');
    } catch (error) {
      console.log('❌ Erro na conexão com banco de dados');
      console.log('💡 Verifique as configurações no arquivo .env');
      return;
    }

    console.log('\n6️⃣ Verificando variáveis de ambiente...');
    
    try {
      await executeCommand('node check-env.js');
      console.log('✅ Variáveis de ambiente OK');
    } catch (error) {
      console.log('❌ Erro nas variáveis de ambiente');
      return;
    }

    console.log('\n🎉 Configuração completa finalizada!');
    console.log('\n📋 Próximos passos:');
    console.log('   1. Iniciar a API: npm run dev');
    console.log('   2. Testar a API: node test-api.js');
    console.log('   3. Acessar: http://localhost:3000');
    
    console.log('\n🔗 Endpoints disponíveis:');
    console.log('   - POST /auth/register - Registrar usuário');
    console.log('   - POST /auth/login - Fazer login');
    console.log('   - GET /usuarios - Listar usuários (protegido)');
    
    console.log('\n💡 Para testar rapidamente:');
    console.log('   curl -X POST http://localhost:3000/auth/register \\');
    console.log('     -H "Content-Type: application/json" \\');
    console.log('     -d \'{"nome":"Teste","email":"teste@email.com","senha":"123456"}\'');

  } catch (error) {
    console.error('\n❌ Erro durante a configuração:', error.message);
    console.log('\n💡 Execute os passos manualmente:');
    console.log('   1. npm install');
    console.log('   2. ./setup-database.sh');
    console.log('   3. node test-database.js');
    console.log('   4. npm run dev');
  }
}

// Executar se o arquivo for executado diretamente
if (require.main === module) {
  setupComplete();
}

module.exports = { setupComplete };
