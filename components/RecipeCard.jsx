import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { RARITIES } from '../constants/recipes';
import RarityBadge from './RarityBadge';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

// Sprite animado do Pokémon (diferente da artwork oficial usada nos detalhes)
const getSpriteUrl = (pokemonId) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemonId}.gif`;

const getSpriteFallbackUrl = (pokemonId) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

export default function RecipeCard({ recipe }) {
  const router = useRouter();
  const [imageError, setImageError] = useState(false);
  const [gifError, setGifError] = useState(false);
  const rarityInfo = RARITIES[recipe.rarity] || RARITIES.COMUM;

  const handlePress = () => {
    router.push({
      pathname: '/details',
      params: { id: recipe.id },
    });
  };

  return (
    <View style={[styles.card, { borderColor: rarityInfo.color + '55' }]}>
      {/* Glow top border by rarity */}
      <View style={[styles.rarityBar, { backgroundColor: rarityInfo.color }]} />

      {/* Pokemon Image — sprite animado (GIF gen-5) */}
      <View style={styles.imageContainer}>
        {!imageError ? (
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
});
