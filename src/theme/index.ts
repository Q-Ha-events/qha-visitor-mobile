import {
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  } from '@expo-google-fonts/inter';
  import { theme } from '@q-ha-events/qha-tokens/native';

  export const { colors, space, radius, typography } = theme;

  export const fonts = { Inter_400Regular, Inter_600SemiBold, Inter_700Bold };

  const families: Record<number, string> = {
    400: 'Inter_400Regular',
    600: 'Inter_600SemiBold',
    700: 'Inter_700Bold',
  };

  export function text(name: keyof typeof typography) {
    const { fontSize, lineHeight, letterSpacing, fontWeight } = typography[name];
    return { fontSize, lineHeight, letterSpacing, fontFamily: families[fontWeight] };
  }