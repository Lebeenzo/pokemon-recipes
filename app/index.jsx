import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  FlatList,
  useWindowDimensions,
} from 'react-native';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RecipeCard from '../components/RecipeCard';
import CreateRecipeModal from '../components/CreateRecipeModal';
import { RARITIES, RARITY_ORDER } from '../constants/recipes';
import { loadRecipes, saveRecipes } from '../constants/storage';
import { COLORS, SPACING, RADIUS } from '../constants/theme';
import { useMusic } from './_layout';

const FILTER_ALL = 'TODOS';

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const { playing, toggle, ready } = useMusic();
  const [recipes, setRecipes] = useState(() => loadRecipes());
  const [modalVisible, setModalVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState(FILTER_ALL);

  const isWide = width >= 768;
  const numColumns = width >= 1200 ? 3 : width >= 768 ? 2 : 1;

  const filteredRecipes = activeFilter === FILTER_ALL
    ? recipes
    : recipes.filter(r => r.rarity === activeFilter);

  const handleSaveRecipe = useCallback((newRecipe) => {
    const updated = [newRecipe, ...recipes];
    setRecipes(updated);
    saveRecipes(updated);
    setModalVisible(false);
  }, [recipes]);

  const handleDeleteRecipe = useCallback((id) => {
    const updated = recipes.filter(r => r.id !== id);
    setRecipes(updated);
    saveRecipes(updated);
  }, [recipes]);

  const filters = [FILTER_ALL, ...RARITY_ORDER];

  return (
    <View style={styles.container}>
      <Navbar playing={playing} onToggleMusic={toggle} musicReady={ready} />

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Banner */}
        <View style={styles.hero}>
          <Text style={styles.heroEmoji}>🍱</Text>
          <Text style={styles.heroTitle}>Receitas do Mundo Pokémon</Text>
          <Text style={styles.heroSub}>
            Descubra o que os Pokémons realmente comem! Receitas lendárias de todos os tipos.
          </Text>

          <TouchableOpacity
            style={styles.createButton}
            onPress={() => setModalVisible(true)}
            activeOpacity={0.85}
          >
            <Text style={styles.createButtonText}>+ Criar Nova Receita</Text>
          </TouchableOpacity>
        </View>

        {/* Stats bar */}
        <View style={styles.statsBar}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{recipes.length}</Text>
            <Text style={styles.statLabel}>Receitas</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {recipes.filter(r => r.rarity === 'LENDARIO').length}
            </Text>
            <Text style={styles.statLabel}>Lendárias</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {new Set(recipes.map(r => r.pokemon)).size}
            </Text>
            <Text style={styles.statLabel}>Pokémons</Text>
          </View>
        </View>

        {/* Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filtersScroll}
          contentContainerStyle={styles.filtersContent}
        >
          {filters.map((f) => {
            const info = f === FILTER_ALL ? null : RARITIES[f];
            const isActive = activeFilter === f;
            const color = info ? info.color : COLORS.primary;
            return (
              <TouchableOpacity
                key={f}
                style={[
                  styles.filterChip,
                  { borderColor: color },
                  isActive && { backgroundColor: color },
                ]}
                onPress={() => setActiveFilter(f)}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.filterChipText,
                  { color: isActive ? '#fff' : color },
                ]}>
                  {f === FILTER_ALL ? '✦ Todos' : info.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Count */}
        <View style={styles.countRow}>
          <Text style={styles.countText}>
            {filteredRecipes.length} receita{filteredRecipes.length !== 1 ? 's' : ''}
            {activeFilter !== FILTER_ALL ? ` ${RARITIES[activeFilter]?.label}s` : ''}
          </Text>
        </View>

        {/* Recipe Grid */}
        {filteredRecipes.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🥺</Text>
            <Text style={styles.emptyText}>Nenhuma receita encontrada!</Text>
            <TouchableOpacity
              style={styles.createButton}
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.createButtonText}>+ Criar Agora</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={[
            styles.grid,
            isWide && { flexDirection: 'row', flexWrap: 'wrap' },
          ]}>
            {filteredRecipes.map((recipe) => (
              <View
                key={recipe.id}
                style={isWide ? { width: `${100 / numColumns}%`, padding: SPACING.sm } : null}
              >
                <RecipeCard recipe={recipe} onDelete={handleDeleteRecipe} />
              </View>
            ))}
          </View>
        )}

        <Footer />
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.85}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <CreateRecipeModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSaveRecipe}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scroll: {
    flex: 1,
  },
  hero: {
    padding: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  heroEmoji: {
    fontSize: 48,
    marginBottom: SPACING.xs,
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.textPrimary,
    textAlign: 'center',
    letterSpacing: 0.5,
    fontFamily: Platform.OS === 'web' ? '"Georgia", serif' : 'serif',
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  heroSub: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 320,
  },
  createButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADIUS.full,
    marginTop: SPACING.xs,
  },
  createButtonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 14,
    letterSpacing: 0.5,
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    gap: SPACING.lg,
    backgroundColor: COLORS.bgCard,
    marginBottom: 1,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.gold,
    fontFamily: Platform.OS === 'web' ? '"Georgia", serif' : 'serif',
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.border,
  },
  filtersScroll: {
    paddingVertical: SPACING.md,
  },
  filtersContent: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    marginRight: SPACING.xs,
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  countRow: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  countText: {
    color: COLORS.textMuted,
    fontSize: 12,
    letterSpacing: 0.5,
  },
  grid: {
    padding: SPACING.md,
    gap: 0,
  },
  empty: {
    padding: SPACING.xxl,
    alignItems: 'center',
    gap: SPACING.md,
  },
  emptyEmoji: {
    fontSize: 48,
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: SPACING.xl,
    right: SPACING.xl,
    width: 56,
    height: 56,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: { boxShadow: '0 4px 20px rgba(233,69,96,0.5)' },
      default: {
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 12,
        elevation: 10,
      },
    }),
  },
  fabText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '300',
    lineHeight: 32,
  },
});
