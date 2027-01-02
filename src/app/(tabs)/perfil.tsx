import { useEffect, useState } from 'react';
import { ScrollView, Text } from 'react-native';
import { supabaseEvents } from '@/services/events/supabase';

export default function Perfil() {
  const [result, setResult] = useState('A ligar ao Supabase...');

  useEffect(() => {
    supabaseEvents
      .search()
      .then((events) =>
        setResult(`${events.length} eventos\n\n${events.map((e) => e.title).join('\n')}`),
      )
      .catch((error: Error) => setResult(error.message));
  }, []);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text>{result}</Text>
    </ScrollView>
  );
}