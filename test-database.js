const { pool, initDatabase } = require('./config/database');

async function testDatabaseConnection() {
  console.log('🧪 Testando conexão com o banco de dados...\n');

  try {
    // Teste 1: Verificar conexão
    console.log('1️⃣ Testando conexão com MySQL...');
    const connection = await pool.getConnection();
    console.log('✅ Conexão com MySQL estabelecida!');
    connection.release();

    // Teste 2: Inicializar banco de dados
    console.log('\n2️⃣ Inicializando banco de dados...');
    await initDatabase();
    console.log('✅ Banco de dados inicializado!');

    // Teste 3: Verificar se a tabela existe
    console.log('\n3️⃣ Verificando tabela de usuários...');
    const [tables] = await pool.execute('SHOW TABLES');
    console.log('📋 Tabelas encontradas:', tables.map(t => Object.values(t)[0]));

    // Teste 4: Verificar estrutura da tabela
    console.log('\n4️⃣ Verificando estrutura da tabela usuarios...');
    const [columns] = await pool.execute('DESCRIBE usuarios');
    console.log('📊 Estrutura da tabela usuarios:');
    columns.forEach(col => {
      console.log(`   - ${col.Field}: ${col.Type} ${col.Null === 'NO' ? '(NOT NULL)' : ''}`);
    });

    // Teste 5: Verificar se há usuários
    console.log('\n5️⃣ Verificando usuários existentes...');
    const [users] = await pool.execute('SELECT COUNT(*) as total FROM usuarios');
    console.log(`👥 Total de usuários: ${users[0].total}`);

    if (users[0].total > 0) {
      const [userList] = await pool.execute('SELECT id, nome, email, created_at FROM usuarios LIMIT 5');
      console.log('📝 Usuários encontrados:');
      userList.forEach(user => {
        console.log(`   - ID: ${user.id}, Nome: ${user.nome}, Email: ${user.email}`);
      });
    }

    // Teste 6: Testar inserção (opcional)
    console.log('\n6️⃣ Testando inserção de usuário...');
    const testUser = {
      nome: 'Usuário Teste',
      email: 'teste@teste.com',
      senha: 'teste123'
    };

    const [result] = await pool.execute(
      'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
      [testUser.nome, testUser.email, testUser.senha]
    );

    console.log(`✅ Usuário de teste inserido com ID: ${result.insertId}`);

    // Limpar usuário de teste
    await pool.execute('DELETE FROM usuarios WHERE id = ?', [result.insertId]);
    console.log('🧹 Usuário de teste removido');

    console.log('\n🎉 Todos os testes de banco de dados passaram!');
    console.log('✅ O banco de dados está configurado corretamente.');

  } catch (error) {
    console.error('\n❌ Erro durante os testes:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Soluções possíveis:');
      console.log('   1. Verifique se o MySQL está rodando');
      console.log('   2. Execute: brew services start mysql (macOS)');
      console.log('   3. Execute: sudo systemctl start mysql (Linux)');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('\n💡 Soluções possíveis:');
      console.log('   1. Verifique as credenciais no arquivo .env');
      console.log('   2. Execute: ./setup-database.sh');
      console.log('   3. Verifique o arquivo DATABASE-SETUP.md');
    } else if (error.code === 'ER_BAD_DB_ERROR') {
      console.log('\n💡 Soluções possíveis:');
      console.log('   1. Execute: ./setup-database.sh');
      console.log('   2. Ou crie o banco manualmente: CREATE DATABASE ailtonvagas_db;');
    }
    
    process.exit(1);
  } finally {
    // Fechar pool de conexões
    await pool.end();
  }
}

// Executar teste se o arquivo for executado diretamente
if (require.main === module) {
  testDatabaseConnection();
}

module.exports = { testDatabaseConnection };
