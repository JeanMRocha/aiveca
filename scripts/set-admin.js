const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const adminEmail = 'app.jmr@gmail.com';

if (!supabaseUrl || !serviceRoleKey) {
  console.error('❌ Erro: SUPABASE_URL ou SERVICE_ROLE_KEY não encontrados no .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function setAdmin() {
  console.log(`🔄 Buscando usuário com email: ${adminEmail}...`);

  try {
    // Buscar o usuário
    const { data: users, error: userError } = await supabase.auth.admin.listUsers();

    if (userError) {
      console.error('❌ Erro ao listar usuários:', userError);
      process.exit(1);
    }

    const user = users?.users.find(u => u.email === adminEmail);
    if (!user) {
      console.error(`❌ Usuário com email ${adminEmail} não encontrado`);
      process.exit(1);
    }

    console.log(`✓ Usuário encontrado: ${user.id}`);

    // Atualizar role para admin
    console.log('🔄 Atualizando role para admin...');
    const { data, error } = await supabase
      .from('profiles')
      .update({ role: 'admin' })
      .eq('id', user.id)
      .select();

    if (error) {
      console.error('❌ Erro ao atualizar role:', error);
      process.exit(1);
    }

    console.log('✅ Sucesso! Seu email agora é admin');
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Role: ${data[0]?.role || 'admin'}`);
    console.log('\n🎉 Faça login novamente para acessar /admin');

  } catch (err) {
    console.error('❌ Erro inesperado:', err.message);
    process.exit(1);
  }
}

setAdmin();
