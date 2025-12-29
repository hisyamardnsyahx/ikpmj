'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { RealtimeChannel } from '@supabase/supabase-js';

export function useRealtime<T>(
  table: string,
  initialData: T[],
  orderBy?: { column: string; ascending?: boolean }
) {
  const [data, setData] = useState<T[]>(initialData);
  const supabase = createClient();

  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  useEffect(() => {
    const channel: RealtimeChannel = supabase
      .channel(`${table}_changes`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table },
        async () => {
          // Refetch data on any change
          let query = supabase.from(table).select('*');
          if (orderBy) {
            query = query.order(orderBy.column, { ascending: orderBy.ascending ?? false });
          }
          const { data: newData } = await query;
          if (newData) {
            setData(newData as T[]);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [table, supabase, orderBy]);

  return data;
}
