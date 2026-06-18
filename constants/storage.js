import { Platform } from 'react-native';
import { INITIAL_RECIPES } from '../constants/recipes';

// Memória sempre ativa — fonte de verdade durante a sessão
let memoryStore = null;

const STORAGE_KEY = 'pokemon_recipes_data';

export const loadRecipes = () => {
  // 1. Memória tem prioridade (mais recente)
  if (memoryStore !== null) return memoryStore;

  // 2. Tenta localStorage (web)
  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      const data = window.localStorage.getItem(STORAGE_KEY);
      if (data) {
        memoryStore = JSON.parse(data);
        return memoryStore;
      }
    }
  } catch (e) {}

  // 3. Fallback: receitas iniciais
  memoryStore = [...INITIAL_RECIPES];
  return memoryStore;
};

export const saveRecipes = (recipes) => {
  memoryStore = recipes;
  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
    }
  } catch (e) {}
};

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
