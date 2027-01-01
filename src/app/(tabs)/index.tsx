import { StyleSheet, Text, View } from 'react-native';
import { colors, space, text } from '@/theme';

export default function Inicio() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>O que procuras?</Text>
      <Text style={styles.info}>Eventos perto de ti</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: space.lg, gap: space.sm, backgroundColor: colors.background },
  title: { ...text('title'), color: colors.textDefault },
  info: { ...text('body'), color: colors.textMuted },
});