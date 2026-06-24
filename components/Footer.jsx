import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../constants/theme';

export default function Footer() {
  return (
    <View style={styles.container}>
      <View style={styles.divider} />
      <View style={styles.inner}>
        <Text style={styles.text}>
          ⚡ Receitas Pokémon • Feito com ❤️ pelos Treinadores ⚡
        </Text>
        <Text style={styles.sub}>
          Todas as receitas são fictícias e para fins de diversão
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.bgCard,
    marginTop: 'auto',
  },
  divider: {
    height: 2,
    backgroundColor: COLORS.primary,
    opacity: 0.4,
  },
  inner: {
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
    gap: SPACING.xs,
  },
  text: {
    color: COLORS.textSecondary,
    fontSize: 12,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  sub: {
    color: COLORS.textMuted,
    fontSize: 10,
    textAlign: 'center',
  },
});
