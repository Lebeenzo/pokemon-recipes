import { Platform } from 'react-native';
import { INITIAL_RECIPES } from '../constants/recipes';

// Simple in-memory + localStorage storage for cross-platform
let memoryStore = null;

const STORAGE_KEY = 'pokemon_recipes_data';

export const loadRecipes = () => {
  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      const data = window.localStorage.getItem(STORAGE_KEY);
      if (data) return JSON.parse(data);
    }
  } catch (e) {}
  return [...INITIAL_RECIPES];
};

export const saveRecipes = (recipes) => {
  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
    }
  } catch (e) {}
  memoryStore = recipes;
};

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
