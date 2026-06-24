import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import { RARITIES } from '../constants/recipes';
import RarityBadge from './RarityBadge';
import { COLORS, SPACING, RADIUS } from '../constants/theme';
import { useFavorites } from '../context/FavoritesContext';
import { shareRecipe } from '../constants/shareRecipe';

// Sprite animado do Pokémon (diferente da artwork oficial usada nos detalhes)
const getSpriteUrl = (pokemonId) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemonId}.gif`;

const getSpriteFallbackUrl = (pokemonId) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

// Ícone de coração SVG para web
function HeartIcon({ filled, color }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill={filled ? color : 'none'}
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

// Ícone de compartilhar SVG para web
function ShareIcon({ color }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}

export default function RecipeCard({ recipe, onDelete }) {
  const router = useRouter();
  const [imageError, setImageError] = useState(false);
  const [gifError, setGifError] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  const rarityInfo = RARITIES[recipe.rarity] || RARITIES.COMUM;
  const favorited = isFavorite(recipe.id);
  const HEART_COLOR = '#e91e63';

  const handlePress = () => {
    router.push({
      pathname: '/details',
      params: { id: recipe.id, pokemonId: recipe.pokemonId },
    });
  };

  const handleDeleteConfirm = () => {
    setConfirmVisible(false);
    onDelete?.(recipe.id);
  };

  const handleShare = (e) => {
    e?.stopPropagation?.();
    shareRecipe(recipe);
  };

  return (
    <>
      {/* Modal de confirmação */}
      <Modal visible={confirmVisible} transparent animationType="fade" onRequestClose={() => setConfirmVisible(false)}>
        <View style={styles.overlay}>
          <View style={styles.confirmBox}>
            <Text style={styles.confirmEmoji}>❌</Text>
            <Text style={styles.confirmTitle}>Excluir receita?</Text>
            <Text style={styles.confirmSub}>
              <Text style={{ color: COLORS.textPrimary, fontWeight: '700' }}>{recipe.name}</Text>
              {' '}será removida permanentemente.
            </Text>
            <View style={styles.confirmBtns}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setConfirmVisible(false)}
                activeOpacity={0.8}
              >
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={handleDeleteConfirm}
                activeOpacity={0.8}
              >
                <Text style={styles.deleteBtnText}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <View style={[styles.card, { borderColor: rarityInfo.color + '55' }]}>
        {/* Glow top border by rarity */}
        <View style={[styles.rarityBar, { backgroundColor: rarityInfo.color }]} />

        {/* Pokemon Image */}
        <View style={styles.imageContainer}>
          {Platform.OS === 'web' ? (
            <img
              src={!gifError ? getSpriteUrl(recipe.pokemonId) : getSpriteFallbackUrl(recipe.pokemonId)}
              alt={recipe.pokemon}
              style={{ width: 96, height: 96, objectFit: 'contain', imageRendering: 'pixelated' }}
              onError={() => {
                if (!gifError) setGifError(true);
                else setImageError(true);
              }}
            />
          ) : !imageError ? (
            <Image
              source={{ uri: !gifError
                ? getSpriteUrl(recipe.pokemonId)
                : getSpriteFallbackUrl(recipe.pokemonId)
              }}
              style={gifError ? styles.imageFallbackSprite : styles.image}
              resizeMode="contain"
              onError={() => {
                if (!gifError) setGifError(true);
                else setImageError(true);
              }}
            />
          ) : (
            <View style={styles.imageFallback}>
              <Text style={styles.imageFallbackText}>🎮</Text>
            </View>
          )}

          <View style={[styles.typeTag, { backgroundColor: rarityInfo.color + '33' }]}>
            <Text style={[styles.typeText, { color: rarityInfo.color }]}>{recipe.type}</Text>
          </View>

          {/* Botão favorito ❤️ */}
          <TouchableOpacity
            style={[
              styles.favoriteBtn,
              favorited && styles.favoriteBtnActive,
            ]}
            onPress={() => toggleFavorite(recipe)}
            activeOpacity={0.8}
            accessibilityLabel={favorited ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          >
            {Platform.OS === 'web' ? (
              <HeartIcon filled={favorited} color={favorited ? HEART_COLOR : '#ffffff'} />
            ) : (
              <Text style={[styles.heartText, favorited && { color: HEART_COLOR }]}>
                {favorited ? '❤️' : '🤍'}
              </Text>
            )}
          </TouchableOpacity>

          {/* Botões compartilhar / excluir — canto superior direito */}
          <View style={styles.topRightActions}>
            <TouchableOpacity
              style={styles.actionIconBtn}
              onPress={handleShare}
              activeOpacity={0.8}
              accessibilityLabel="Compartilhar receita"
            >
              {Platform.OS === 'web' ? (
                <ShareIcon color="#ffffff" />
              ) : (
                <Text style={styles.shareIconText}>📤</Text>
              )}
            </TouchableOpacity>

            {onDelete && (
              <TouchableOpacity
                style={[styles.actionIconBtn, styles.deleteIconBtn]}
                onPress={() => setConfirmVisible(true)}
                activeOpacity={0.8}
                accessibilityLabel="Excluir receita"
              >
                {Platform.OS === 'web' ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ff6b6b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                    <path d="M10 11v6M14 11v6"/>
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                  </svg>
                ) : (
                  <Text style={styles.deleteIconText}>✕</Text>
                )}
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.pokemonName}>{recipe.pokemon}</Text>
          <Text style={styles.recipeName} numberOfLines={2}>{recipe.name}</Text>

          <Text style={styles.description} numberOfLines={2}>
            {recipe.description}
          </Text>

          <View style={styles.meta}>
            <Text style={styles.metaItem}>⏱ {recipe.cookTime}</Text>
            <Text style={styles.metaItem}>🍽 {recipe.servings} porções</Text>
          </View>

          <RarityBadge rarity={recipe.rarity} />

          <TouchableOpacity
            style={[styles.button, { borderColor: rarityInfo.color }]}
            onPress={handlePress}
            activeOpacity={0.8}
          >
            <Text style={[styles.buttonText, { color: rarityInfo.color }]}>
              Ver Receita ▶
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: SPACING.md,
    ...Platform.select({
      web: {
        boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
        transition: 'transform 0.2s ease',
        cursor: 'default',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 6,
      },
    }),
  },
  rarityBar: {
    height: 3,
    width: '100%',
  },
  imageContainer: {
    backgroundColor: COLORS.bgCardAlt,
    alignItems: 'center',
    justifyContent: 'center',
    height: 160,
    position: 'relative',
  },
  image: {
    width: 96,
    height: 96,
  },
  imageFallbackSprite: {
    width: 80,
    height: 80,
  },
  imageFallback: {
    width: 130,
    height: 130,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageFallbackText: {
    fontSize: 60,
  },
  typeTag: {
    position: 'absolute',
    bottom: SPACING.sm,
    right: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
  },
  typeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  // Botão favorito — canto superior esquerdo
  favoriteBtn: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.sm,
    width: 32,
    height: 32,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteBtnActive: {
    backgroundColor: 'rgba(233,30,99,0.18)',
    borderColor: '#e91e6388',
  },
  heartText: {
    fontSize: 15,
    color: '#ffffff',
  },
  // Botões compartilhar/excluir — canto superior direito, lado a lado
  topRightActions: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  actionIconBtn: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareIconText: {
    fontSize: 13,
  },
  deleteIconBtn: {
    borderColor: '#ff4d4d55',
  },
  deleteIconText: {
    fontSize: 15,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  pokemonName: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  recipeName: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    lineHeight: 24,
    fontFamily: Platform.OS === 'web' ? '"Georgia", serif' : 'serif',
  },
  description: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
  },
  meta: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  metaItem: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  button: {
    borderWidth: 1.5,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  confirmBox: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: '#ff4d4d44',
    ...Platform.select({
      web: { boxShadow: '0 8px 40px rgba(0,0,0,0.6)' },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 12,
      },
    }),
  },
  confirmEmoji: {
    fontSize: 36,
    marginBottom: SPACING.xs,
  },
  confirmTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.textPrimary,
    fontFamily: Platform.OS === 'web' ? '"Georgia", serif' : 'serif',
  },
  confirmSub: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  confirmBtns: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
    width: '100%',
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  cancelBtnText: {
    color: COLORS.textSecondary,
    fontWeight: '700',
    fontSize: 14,
  },
  deleteBtn: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: '#e53935',
    alignItems: 'center',
  },
  deleteBtnText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 14,
  },
});
