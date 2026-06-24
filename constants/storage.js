import { Platform } from 'react-native';
import { INITIAL_RECIPES } from '../constants/recipes';

// Memória sempre ativa — fonte de verdade durante a sessão
let memoryStore = null;
let favoritesStore = null;
let profileStore = null;
let friendsStore = null;

const STORAGE_KEY = 'pokemon_recipes_data';
const FAVORITES_KEY = 'pokemon_recipes_favorites';
const PROFILE_KEY = 'pokemon_recipes_profile';
const FRIENDS_KEY = 'pokemon_recipes_friends';

export const generateFriendCode = () => {
  // 4 letras + 4 números, ex: "PIKA-3821" — sem I/O pra evitar confusão com 1/0
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const numbers = '0123456789';
  let code = '';
  for (let i = 0; i < 4; i++) code += letters[Math.floor(Math.random() * letters.length)];
  code += '-';
  for (let i = 0; i < 4; i++) code += numbers[Math.floor(Math.random() * numbers.length)];
  return code;
};

const createDefaultProfile = () => ({
  name: 'Treinador Pokémon',
  avatarPokemonId: 25, // Pikachu como padrão
  friendCode: generateFriendCode(),
});

export const loadRecipes = () => {
  if (memoryStore !== null) return memoryStore;

  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      const data = window.localStorage.getItem(STORAGE_KEY);
      if (data) {
        memoryStore = JSON.parse(data);
        return memoryStore;
      }
    }
  } catch (e) {}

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

export const loadFavorites = () => {
  if (favoritesStore !== null) return favoritesStore;

  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      const data = window.localStorage.getItem(FAVORITES_KEY);
      if (data) {
        favoritesStore = JSON.parse(data);
        return favoritesStore;
      }
    }
  } catch (e) {}

  favoritesStore = [];
  return favoritesStore;
};

export const saveFavorites = (favorites) => {
  favoritesStore = favorites;
  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  } catch (e) {}
};

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const loadProfile = () => {
  if (profileStore !== null) return profileStore;

  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      const data = window.localStorage.getItem(PROFILE_KEY);
      if (data) {
        profileStore = JSON.parse(data);
        return profileStore;
      }
    }
  } catch (e) {}

  profileStore = createDefaultProfile();
  return profileStore;
};

export const saveProfile = (profile) => {
  profileStore = profile;
  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    }
  } catch (e) {}
};

export const loadFriends = () => {
  if (friendsStore !== null) return friendsStore;

  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      const data = window.localStorage.getItem(FRIENDS_KEY);
      if (data) {
        friendsStore = JSON.parse(data);
        return friendsStore;
      }
    }
  } catch (e) {}

  friendsStore = [];
  return friendsStore;
};

export const saveFriends = (friends) => {
  friendsStore = friends;
  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(FRIENDS_KEY, JSON.stringify(friends));
    }
  } catch (e) {}
};
