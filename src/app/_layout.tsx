import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { fonts } from '@/theme';

export default function RootLayout() {
  const [loaded, error] = useFonts(fonts);
  if (!loaded && !error) return null;

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}