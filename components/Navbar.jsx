import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING } from '../constants/theme';
import { useFavorites } from '../context/FavoritesContext';
import { useUser } from '../context/UserContext';
import { getAvatarSpriteUrl } from '../constants/avatars';

export default function Navbar({ title = 'Receitas Pokémon', playing, onToggleMusic, musicReady }) {
  const router = useRouter();
  const { favoritesCount } = useFavorites();
  const { profile } = useUser();

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.pokeball}>⬟</Text>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>

        {/* Botão favoritos */}
        <TouchableOpacity
          onPress={() => router.push('/favorites')}
          style={styles.iconBtn}
          activeOpacity={0.7}
          accessibilityLabel="Ver favoritos"
        >
          {Platform.OS === 'web' ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill={favoritesCount > 0 ? '#e91e63' : 'none'}
              stroke={favoritesCount > 0 ? '#e91e63' : '#aaa'}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          ) : (
            <Text style={styles.heartEmoji}>
              {favoritesCount > 0 ? '❤️' : '🤍'}
            </Text>
          )}
          {favoritesCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {favoritesCount > 99 ? '99+' : favoritesCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Botão de música */}
        <TouchableOpacity
          onPress={onToggleMusic}
          style={[styles.iconBtn, playing && styles.musicBtnActive]}
          activeOpacity={0.7}
          accessibilityLabel={playing ? 'Pausar música' : 'Tocar música'}
        >
          <Text style={styles.musicIcon}>{playing ? '🎵' : '🔇'}</Text>
        </TouchableOpacity>

        {/* Botão de perfil */}
        <TouchableOpacity
          onPress={() => router.push('/profile')}
          style={styles.profileBtn}
          activeOpacity={0.7}
          accessibilityLabel="Ver perfil"
        >
          {Platform.OS === 'web' ? (
            <img
              src={getAvatarSpriteUrl(profile.avatarPokemonId)}
              alt="Avatar"
              style={{ width: 22, height: 22, objectFit: 'contain', imageRendering: 'pixelated' }}
            />
          ) : (
            <Image
              source={{ uri: getAvatarSpriteUrl(profile.avatarPokemonId) }}
              style={styles.profileAvatarImage}
              resizeMode="contain"
            />
          )}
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
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.bgCardAlt,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  musicBtnActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '22',
  },
  musicIcon: {
    fontSize: 16,
  },
  heartEmoji: {
    fontSize: 16,
  },
  // Botão de perfil — avatar do usuário
  profileBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.bgCardAlt,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatarImage: {
    width: 22,
    height: 22,
  },
  // Badge de contagem sobre o ícone de favoritos
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#e91e63',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: COLORS.bgCard,
  },
  badgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '800',
    lineHeight: 12,
  },
  divider: {
    height: 2,
    backgroundColor: COLORS.primary,
    opacity: 0.6,
  },
});
