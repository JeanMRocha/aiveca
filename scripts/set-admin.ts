import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const adminEmail = 'app.jmr@gmail.com';

if (!supabaseUrl || !serviceRoleKey) {
  console.error('❌ SUPABASE_URL ou SERVICE_ROLE_KEY não encontrados no .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function setAdmin() {
  console.log(`🔄 Definindo ${adminEmail} como admin...`);

  try {
    const { data: users, error: userError } = await supabase.auth.admin.listUsers();

    if (userError) {
      console.error('❌ Erro ao listar usuários:', userError);
      process.exit(1);
    }

    const user = users?.users.find(u => u.email === adminEmail);
    if (!user) {
      console.error(`❌ Usuário ${adminEmail} não encontrado`);
      process.exit(1);
    }

    const { data, error } = await supabase
      .from('profiles')
      .update({ role: 'admin' })
      .eq('id', user.id)
      .select();

    if (error) {
      console.error('❌ Erro:', error);
      process.exit(1);
    }

    console.log('✅ Sucesso!');
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Role: admin`);
    console.log('\n🎉 Faça login novamente para acessar /admin');

  } catch (err) {
    console.error('❌ Erro:', err instanceof Error ? err.message : err);
    process.exit(1);
  }
}

setAdmin();
