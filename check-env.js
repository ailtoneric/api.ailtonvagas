require('dotenv').config();

console.log('🔧 Verificando configurações das variáveis de ambiente...\n');

// Função para verificar se uma variável está definida
function checkEnvVar(name, required = true) {
  const value = process.env[name];
  const status = value ? '✅' : '❌';
  const displayValue = name.includes('PASSWORD') || name.includes('SECRET') 
    ? (value ? '***DEFINIDA***' : 'NÃO DEFINIDA')
    : (value || 'NÃO DEFINIDA');
  
  console.log(`${status} ${name}: ${displayValue}`);
  
  if (required && !value) {
    console.log(`   ⚠️  Variável obrigatória não definida!`);
    return false;
  }
  return true;
}

console.log('📋 Configurações do Servidor:');
checkEnvVar('PORT');
checkEnvVar('NODE_ENV');

console.log('\n🗄️  Configurações do Banco de Dados:');
const dbVars = [
  'DB_HOST',
  'DB_USER', 
  'DB_PASSWORD',
  'DB_NAME',
  'DB_PORT'
];

let dbOk = true;
dbVars.forEach(varName => {
  if (!checkEnvVar(varName, varName !== 'DB_PASSWORD')) {
    dbOk = false;
  }
});

console.log('\n🔐 Configurações de Segurança:');
checkEnvVar('JWT_SECRET');
checkEnvVar('JWT_EXPIRES_IN');
checkEnvVar('BCRYPT_ROUNDS');

console.log('\n📊 Resumo:');
console.log(`   Porta do servidor: ${process.env.PORT || 3000}`);
console.log(`   Ambiente: ${process.env.NODE_ENV || 'development'}`);
console.log(`   Banco de dados: ${process.env.DB_NAME || 'ailtonvagas_db'}`);
console.log(`   Host do banco: ${process.env.DB_HOST || 'localhost'}`);
console.log(`   Usuário do banco: ${process.env.DB_USER || 'root'}`);

if (dbOk) {
  console.log('\n✅ Todas as variáveis obrigatórias estão configuradas!');
  console.log('🚀 Você pode iniciar a API com: npm run dev');
} else {
  console.log('\n❌ Algumas variáveis obrigatórias estão faltando.');
  console.log('💡 Verifique o arquivo .env e configure as variáveis necessárias.');
}

console.log('\n💡 Dicas:');
console.log('   - Se DB_PASSWORD estiver vazio, o MySQL deve estar configurado sem senha');
console.log('   - JWT_SECRET foi gerado automaticamente para segurança');
console.log('   - BCRYPT_ROUNDS=12 é um valor seguro para criptografia');
