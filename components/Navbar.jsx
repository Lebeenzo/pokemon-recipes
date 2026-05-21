import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { COLORS, SPACING } from '../constants/theme';

export default function Navbar({ title = 'Receitas Pokémon', playing, onToggleMusic, musicReady }) {
  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.pokeball}>⬟</Text>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>

        {/* Botão de música — sempre visível, indica estado */}
        <TouchableOpacity
          onPress={onToggleMusic}
          style={[styles.musicBtn, playing && styles.musicBtnActive]}
          activeOpacity={0.7}
          accessibilityLabel={playing ? 'Pausar música' : 'Tocar música'}
        >
          <Text style={styles.musicIcon}>{playing ? '🎵' : '🔇'}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.divider} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.bgCard,
    paddingTop: Platform.OS === 'ios' ? 50 : Platform.OS === 'android' ? 30 : 0,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 100,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  pokeball: {
    fontSize: 20,
    color: COLORS.primary,
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.textPrimary,
    letterSpacing: 1.5,
    fontFamily: Platform.OS === 'web' ? '"Georgia", serif' : 'serif',
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  musicBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.bgCardAlt,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  musicBtnActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '22',
  },
  musicIcon: {
    fontSize: 16,
  },
  divider: {
    height: 2,
    backgroundColor: COLORS.primary,
    opacity: 0.6,
  },
});
