import { Share, Platform } from 'react-native';

// Monta um texto curto, usado ao compartilhar direto do card da receita
export function buildShortShareText(recipe) {
  return (
    `🍳 ${recipe.name}\n` +
    `Receita de ${recipe.pokemon} (${recipe.type})\n\n` +
    `${recipe.description}\n\n` +
    `⏱ ${recipe.cookTime} • 🍽 ${recipe.servings} porções\n\n` +
    `Receitas Pokémon — feito com ❤️ pelos Treinadores!`
  );
}

// Monta um texto completo, usado ao compartilhar da tela de detalhes (inclui ingredientes)
export function buildFullShareText(recipe) {
  const ingredientsList = recipe.ingredients?.length
    ? recipe.ingredients.map((item) => `• ${item}`).join('\n')
    : null;

  return (
    `🍳 ${recipe.name}\n` +
    `Receita de ${recipe.pokemon} (${recipe.type})\n\n` +
    `${recipe.description}\n\n` +
    `⏱ ${recipe.cookTime} • 🍽 ${recipe.servings} porções\n` +
    (ingredientsList ? `\nIngredientes:\n${ingredientsList}\n` : '') +
    `\nReceitas Pokémon — feito com ❤️ pelos Treinadores!`
  );
}

// Dispara o compartilhamento nativo (iOS/Android) ou Web Share API (web, quando suportada)
export async function shareRecipe(recipe, { full = false } = {}) {
  const message = full ? buildFullShareText(recipe) : buildShortShareText(recipe);
  const title = recipe.name;

  try {
    if (Platform.OS === 'web') {
      if (navigator.share) {
        await navigator.share({ title, text: message });
      } else if (navigator.clipboard) {
        // Fallback: navegadores sem suporte à Web Share API (ex: a maioria dos desktops)
        await navigator.clipboard.writeText(message);
        return { copiedToClipboard: true };
      } else {
        console.warn('Compartilhamento não suportado neste navegador.');
        return { unsupported: true };
      }
    } else {
      await Share.share({ message, title });
    }
  } catch (error) {
    // O usuário cancelar o compartilhamento também cai aqui em alguns dispositivos — não é um erro real
    console.warn('Erro ao compartilhar receita:', error);
  }
}
