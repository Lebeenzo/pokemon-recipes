import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RecipeCard from '../components/RecipeCard';
import { useFavorites } from '../context/FavoritesContext';
import { loadRecipes, saveRecipes } from '../constants/storage';
import { COLORS, SPACING, RADIUS } from '../constants/theme';
import { useMusic } from './_layout';
import { useState, useCallback } from 'react';

export default function FavoritesScreen() {
  const { width } = useWindowDimensions();
  const { playing, toggle, ready } = useMusic();
  const { favorites, favoritesCount } = useFavorites();
  const router = useRouter();
  const [recipes, setRecipes] = useState(() => loadRecipes());

  const isWide = width >= 768;
  const numColumns = width >= 1200 ? 3 : width >= 768 ? 2 : 1;

  const handleDeleteRecipe = useCallback((id) => {
    const updated = recipes.filter((r) => r.id !== id);
    setRecipes(updated);
    saveRecipes(updated);
  }, [recipes]);

  return (
    <View style={styles.container}>
      <Navbar title="Favoritos" playing={playing} onToggleMusic={toggle} musicReady={ready} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backRow} onPress={() => router.back()}>
              <Text style={styles.backText}>← Todas as Receitas</Text>
            </TouchableOpacity>

            <View style={styles.headerContent}>
              <Text style={styles.headerEmoji}>❤️</Text>
              <Text style={styles.headerTitle}>Meus Favoritos</Text>
              <Text style={styles.headerSub}>
                {favoritesCount > 0
                  ? `${favoritesCount} receita${favoritesCount !== 1 ? 's' : ''} salva${favoritesCount !== 1 ? 's' : ''}`
                  : 'Nenhuma receita favoritada ainda'}
              </Text>
            </View>
          </View>

          {/* Empty state */}
          {favoritesCount === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyEmoji}>💔</Text>
              <Text style={styles.emptyTitle}>Nada por aqui ainda!</Text>
              <Text style={styles.emptySub}>
                Toque no ícone ❤️ de qualquer receita para adicioná-la aqui.
              </Text>
              <TouchableOpacity
                style={styles.exploreBtn}
                onPress={() => router.back()}
                activeOpacity={0.85}
              >
                <Text style={styles.exploreBtnText}>Explorar Receitas</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              {/* Count */}
              <View style={styles.countRow}>
                <Text style={styles.countText}>
                  {favoritesCount} favorita{favoritesCount !== 1 ? 's' : ''}
                </Text>
              </View>

              {/* Grid */}
              <View
                style={[
                  styles.grid,
                  isWide && { flexDirection: 'row', flexWrap: 'wrap' },
                ]}
              >
                {favorites.map((recipe) => (
                  <View
                    key={recipe.id}
                    style={
                      isWide
                        ? { width: `${100 / numColumns}%`, padding: SPACING.sm }
                        : null
                    }
                  >
                    <RecipeCard recipe={recipe} onDelete={handleDeleteRecipe} />
                  </View>
                ))}
              </View>
            </>
          )}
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backRow: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  backText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  headerContent: {
    padding: SPACING.xl,
    paddingTop: SPACING.sm,
    alignItems: 'center',
    gap: SPACING.xs,
  },
  headerEmoji: {
    fontSize: 44,
    marginBottom: SPACING.xs,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.textPrimary,
    textAlign: 'center',
    letterSpacing: 0.5,
    fontFamily: Platform.OS === 'web' ? '"Georgia", serif' : 'serif',
    textShadowColor: '#e91e63',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  headerSub: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  empty: {
    padding: SPACING.xxl,
    alignItems: 'center',
    gap: SPACING.md,
    marginTop: SPACING.xl,
  },
  emptyEmoji: {
    fontSize: 56,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  emptySub: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 280,
  },
  exploreBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADIUS.full,
    marginTop: SPACING.sm,
  },
  exploreBtnText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 14,
    letterSpacing: 0.5,
  },
  countRow: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  countText: {
    color: COLORS.textMuted,
    fontSize: 12,
    letterSpacing: 0.5,
  },
  grid: {
    padding: SPACING.md,
  },
});
