''use client'';

import { useCallback, useEffect, useState } from ''react'';
import { createClient } from ''@/lib/supabase/client'';
import type { Database } from ''@/types/database.types'';

type Ticket = Database[''public''][''Tables''][''tickets''][''Row''];

export function useTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const fetchTickets = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error: fetchError } = await supabase
        .from(''tickets'')
        .select(''*'')
        .order(''created_at'', { ascending: false });

      if (fetchError) throw fetchError;
      setTickets(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : ''Erro ao carregar tickets'');
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const createTicket = useCallback(
    async (ticket: Omit<Ticket, ''id'' | ''created_at'' | ''updated_at''>) => {
      const { data, error: createError } = await supabase
        .from(''tickets'')
        .insert([ticket])
        .select()
        .single();

      if (createError) throw createError;
      setTickets((prev) => [data, ...prev]);
      return data;
    },
    [supabase]
  );

  const updateTicket = useCallback(
    async (id: string, updates: Partial<Ticket>) => {
      const { data, error: updateError } = await supabase
        .from(''tickets'')
        .update(updates)
        .eq(''id'', id)
        .select()
        .single();

      if (updateError) throw updateError;
      setTickets((prev) =>
        prev.map((t) => (t.id === id ? data : t))
      );
      return data;
    },
    [supabase]
  );

  return {
    tickets,
    loading,
    error,
    fetchTickets,
    createTicket,
    updateTicket,
  };
}
