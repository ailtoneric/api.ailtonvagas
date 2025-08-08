const { exec } = require('child_process');
const fs = require('fs');
require('dotenv').config();

console.log('🔐 Configurando senha do MySQL...\n');

// Função para executar comandos
function executeCommand(command) {
  return new Promise((resolve, reject) => {
    exec(command, (error, stdout, stderr) => {
      if (error) {
        reject(error);
      } else {
        resolve(stdout);
      }
    });
  });
}

// Função para atualizar o arquivo .env
function updateEnvFile(password) {
  const envPath = '.env';
  let envContent = fs.readFileSync(envPath, 'utf8');
  
  // Substituir a linha DB_PASSWORD
  envContent = envContent.replace(
    /DB_PASSWORD=.*/,
    `DB_PASSWORD=${password}`
  );
  
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Arquivo .env atualizado com a senha!');
}

async function setupMySQLPassword() {
  try {
    console.log('1️⃣ Verificando se o MySQL está rodando...');
    
    // Testar conexão sem senha
    try {
      await executeCommand('mysql -u root -e "SELECT 1"');
      console.log('✅ MySQL está rodando e aceita conexão sem senha');
      console.log('💡 Configuração atual está correta para desenvolvimento');
      return;
    } catch (error) {
      console.log('⚠️  MySQL requer senha ou não está rodando');
    }

    console.log('\n2️⃣ Tentando conectar com senha padrão...');
    
    // Tentar senhas comuns
    const commonPasswords = ['', 'root', 'password', '123456', 'mysql'];
    
    for (const password of commonPasswords) {
      try {
        const testCommand = password 
          ? `mysql -u root -p${password} -e "SELECT 1"`
          : 'mysql -u root -e "SELECT 1"';
        
        await executeCommand(testCommand);
        console.log(`✅ Conectou com senha: ${password || '(sem senha)'}`);
        
        if (password) {
          updateEnvFile(password);
        }
        return;
      } catch (error) {
        // Continua para próxima senha
      }
    }

    console.log('\n❌ Não foi possível conectar automaticamente.');
    console.log('\n💡 Opções para configurar manualmente:');
    console.log('   1. Execute: ./setup-database.sh');
    console.log('   2. Ou configure manualmente no arquivo .env');
    console.log('   3. Ou reset a senha do MySQL');
    
    console.log('\n📝 Para resetar a senha do MySQL:');
    console.log('   # Parar MySQL');
    console.log('   sudo systemctl stop mysql');
    console.log('   ');
    console.log('   # Iniciar em modo seguro');
    console.log('   sudo mysqld_safe --skip-grant-tables &');
    console.log('   ');
    console.log('   # Conectar sem senha');
    console.log('   mysql -u root');
    console.log('   ');
    console.log('   # Resetar senha');
    console.log('   USE mysql;');
    console.log('   ALTER USER \'root\'@\'localhost\' IDENTIFIED BY \'nova_senha\';');
    console.log('   FLUSH PRIVILEGES;');
    console.log('   EXIT;');
    console.log('   ');
    console.log('   # Parar MySQL seguro');
    console.log('   sudo killall mysqld');
    console.log('   ');
    console.log('   # Reiniciar MySQL normal');
    console.log('   sudo systemctl start mysql');

  } catch (error) {
    console.error('❌ Erro durante a configuração:', error.message);
  }
}

// Executar se o arquivo for executado diretamente
if (require.main === module) {
  setupMySQLPassword();
}

module.exports = { setupMySQLPassword };
