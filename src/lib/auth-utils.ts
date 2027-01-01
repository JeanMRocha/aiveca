import { createClient } from '@/lib/supabase/server';

export async function getUserRole(userId: string): Promise<'admin' | 'client' | null> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Erro ao buscar role:', error);
      return null;
    }

    return data?.role || 'client';
  } catch (err) {
    console.error('Erro ao verificar role:', err);
    return null;
  }
}

export async function getAdminEmails(): Promise<string[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('profiles')
      .select('id')
      .eq('role', 'admin');

    if (error || !data) return [];
    return data.map(p => p.id);
  } catch (err) {
    return [];
  }
}
