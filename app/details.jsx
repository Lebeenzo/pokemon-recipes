import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { RARITIES } from '../constants/recipes';
import { loadRecipes } from '../constants/storage';
import RarityBadge from '../components/RarityBadge';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { COLORS, SPACING, RADIUS } from '../constants/theme';
import { shareRecipe } from '../constants/shareRecipe';
import { useMusic } from './_layout';

export default function DetailsScreen() {
  const { id, pokemonId: paramPokemonId } = useLocalSearchParams();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { playing, toggle, ready } = useMusic();
  const [imageError, setImageError] = useState(false);
  const [activeTab, setActiveTab] = useState('ingredientes');

  // Reseta o erro de imagem sempre que mudar de receita
  React.useEffect(() => { setImageError(false); }, [id]);

  const recipes = loadRecipes();
  const recipe = recipes.find(r => r.id === id);

  const handleShare = () => {
    if (recipe) shareRecipe(recipe, { full: true });
  };

  if (!recipe) {
    return (
      <View style={styles.container}>
        <Navbar title="Receita não encontrada" playing={playing} onToggleMusic={toggle} musicReady={ready} />
        <View style={styles.notFound}>
          <Text style={styles.notFoundEmoji}>😢</Text>
          <Text style={styles.notFoundText}>Receita não encontrada!</Text>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backBtnText}>← Voltar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const rarityInfo = RARITIES[recipe.rarity] || RARITIES.COMUM;
  const isWide = width >= 768;

  // Garante que o pokemonId seja válido — tenta da receita, depois do param, depois default (Pikachu=25)
  const resolvedPokemonId = recipe.pokemonId || Number(paramPokemonId) || 25;
  const artworkUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${resolvedPokemonId}.png`;

  return (
    <View style={styles.container}>
      <Navbar title={recipe.name} playing={playing} onToggleMusic={toggle} musicReady={ready} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backRow} onPress={() => router.back()}>
          <Text style={styles.backText}>← Todas as Receitas</Text>
        </TouchableOpacity>

        {/* Hero */}
        <View style={[styles.hero, { borderBottomColor: rarityInfo.color }]}>
          {/* Rarity top bar */}
          <View style={[styles.rarityTopBar, { backgroundColor: rarityInfo.color }]} />

          <View style={[styles.heroInner, isWide && styles.heroInnerWide]}>
            {/* Image section */}
            <View style={[styles.imageSection, isWide && styles.imageSectionWide]}>
              <View style={[styles.imageBg, { borderColor: rarityInfo.color + '55' }]}>
                {imageError ? (
                  <Text style={{ fontSize: 80 }}>🎮</Text>
                ) : Platform.OS === 'web' ? (
                  <img
                    src={artworkUrl}
                    alt={recipe.pokemon}
                    style={{ width: 180, height: 180, objectFit: 'contain' }}
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <Image
                    source={{ uri: artworkUrl }}
                    style={styles.image}
                    resizeMode="contain"
                    onError={() => setImageError(true)}
                  />
                )}
              </View>
              <View style={[styles.typeChip, { backgroundColor: rarityInfo.color + '33', borderColor: rarityInfo.color }]}>
                <Text style={[styles.typeChipText, { color: rarityInfo.color }]}>{recipe.type}</Text>
              </View>
            </View>

            {/* Info section */}
            <View style={[styles.infoSection, isWide && styles.infoSectionWide]}>
              <Text style={[styles.pokemonLabel, { color: rarityInfo.color }]}>
                {recipe.pokemon}
              </Text>
              <Text style={styles.recipeName}>{recipe.name}</Text>

              <View style={styles.badgeRow}>
                <RarityBadge rarity={recipe.rarity} />

                <TouchableOpacity
                  style={[styles.shareBtn, { borderColor: rarityInfo.color }]}
                  onPress={handleShare}
                  activeOpacity={0.8}
                  accessibilityLabel="Compartilhar receita"
                >
                  <Text style={[styles.shareBtnText, { color: rarityInfo.color }]}>
                    📤 Compartilhar
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.description}>{recipe.description}</Text>

              <View style={styles.metaGrid}>
                <View style={styles.metaCard}>
                  <Text style={styles.metaIcon}>⏱</Text>
                  <Text style={styles.metaValue}>{recipe.cookTime}</Text>
                  <Text style={styles.metaKey}>Tempo</Text>
                </View>
                <View style={styles.metaCard}>
                  <Text style={styles.metaIcon}>🍽</Text>
                  <Text style={styles.metaValue}>{recipe.servings}</Text>
                  <Text style={styles.metaKey}>Porções</Text>
                </View>
                <View style={styles.metaCard}>
                  <Text style={styles.metaIcon}>🥗</Text>
                  <Text style={styles.metaValue}>{recipe.ingredients?.length || 0}</Text>
                  <Text style={styles.metaKey}>Ingredientes</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          {['ingredientes', 'preparo'].map(tab => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && {
                  borderBottomColor: rarityInfo.color,
                  borderBottomWidth: 2,
                },
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[
                styles.tabText,
                { color: activeTab === tab ? rarityInfo.color : COLORS.textMuted },
              ]}>
                {tab === 'ingredientes' ? '🧂 Ingredientes' : '👨‍🍳 Modo de Preparo'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        <View style={styles.tabContent}>
          {activeTab === 'ingredientes' ? (
            recipe.ingredients?.length > 0 ? (
              recipe.ingredients.map((ingredient, i) => (
                <View key={i} style={styles.ingredientRow}>
                  <View style={[styles.ingredientDot, { backgroundColor: rarityInfo.color }]} />
                  <Text style={styles.ingredientText}>{ingredient}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.emptyTabText}>Nenhum ingrediente cadastrado.</Text>
            )
          ) : (
            recipe.steps?.length > 0 ? (
              recipe.steps.map((step, i) => (
                <View key={i} style={styles.stepRow}>
                  <View style={[styles.stepNumber, { backgroundColor: rarityInfo.color }]}>
                    <Text style={styles.stepNumberText}>{i + 1}</Text>
                  </View>
                  <Text style={styles.stepText}>{step}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.emptyTabText}>Nenhum passo cadastrado.</Text>
            )
          )}
        </View>

        {/* CTA */}
        <View style={styles.ctaSection}>
          <View style={[styles.ctaCard, { borderColor: rarityInfo.color + '55' }]}>
            <Text style={styles.ctaTitle}>Bom apetite, Treinador! 🎉</Text>
            <Text style={styles.ctaText}>
              Esta receita foi aprovada pelo próprio {recipe.pokemon}. Prepare com carinho!
            </Text>
            <TouchableOpacity
              style={[styles.ctaButton, { backgroundColor: rarityInfo.color }]}
              onPress={() => router.back()}
            >
              <Text style={styles.ctaButtonText}>← Ver mais receitas</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Footer />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
  },
  notFoundEmoji: { fontSize: 48 },
  notFoundText: { color: COLORS.textSecondary, fontSize: 18, fontWeight: '600' },
  backBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
  },
  backBtnText: { color: '#fff', fontWeight: '700' },
  backRow: {
    padding: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  backText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  hero: {
    borderBottomWidth: 1,
    overflow: 'hidden',
  },
  rarityTopBar: {
    height: 4,
  },
  heroInner: {
    padding: SPACING.lg,
    gap: SPACING.lg,
  },
  heroInnerWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  imageSection: {
    alignItems: 'center',
    gap: SPACING.sm,
  },
  imageSectionWide: {
    width: 280,
  },
  imageBg: {
    width: 200,
    height: 200,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.bgCardAlt,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    overflow: 'hidden',
  },
  image: {
    width: 180,
    height: 180,
  },
  typeChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  typeChipText: {
    fontSize: 13,
    fontWeight: '700',
  },
  infoSection: {
    gap: SPACING.md,
    flex: 1,
  },
  infoSectionWide: {
    flex: 1,
    paddingLeft: SPACING.lg,
  },
  pokemonLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  recipeName: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.textPrimary,
    lineHeight: 32,
    fontFamily: Platform.OS === 'web' ? '"Georgia", serif' : 'serif',
  },
  description: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    flexWrap: 'wrap',
  },
  shareBtn: {
    borderWidth: 1.5,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  shareBtnText: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  metaGrid: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  metaCard: {
    flex: 1,
    backgroundColor: COLORS.bgCardAlt,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    alignItems: 'center',
    gap: 2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  metaIcon: { fontSize: 18 },
  metaValue: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  metaKey: {
    fontSize: 10,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.bgCard,
  },
  tab: {
    flex: 1,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  tabContent: {
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  ingredientDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  ingredientText: {
    color: COLORS.textSecondary,
    fontSize: 15,
    flex: 1,
    lineHeight: 22,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 2,
  },
  stepNumberText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 12,
  },
  stepText: {
    color: COLORS.textSecondary,
    fontSize: 15,
    flex: 1,
    lineHeight: 24,
  },
  emptyTabText: {
    color: COLORS.textMuted,
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
    paddingVertical: SPACING.xl,
  },
  ctaSection: {
    padding: SPACING.lg,
  },
  ctaCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.md,
    borderWidth: 1,
  },
  ctaTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
    fontFamily: Platform.OS === 'web' ? '"Georgia", serif' : 'serif',
  },
  ctaText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  ctaButton: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
  },
  ctaButtonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 14,
  },
});
