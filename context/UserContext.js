import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  loadProfile,
  saveProfile,
  loadFriends,
  saveFriends,
  generateFriendCode,
} from '../constants/storage';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [profile, setProfile] = useState(() => loadProfile());
  const [friends, setFriends] = useState(() => loadFriends());

  const updateProfile = useCallback((updates) => {
    setProfile((prev) => {
      const next = { ...prev, ...updates };
      saveProfile(next);
      return next;
    });
  }, []);

  const regenerateFriendCode = useCallback(() => {
    updateProfile({ friendCode: generateFriendCode() });
  }, [updateProfile]);

  const setAvatar = useCallback((pokemonId) => {
    updateProfile({ avatarPokemonId: pokemonId });
  }, [updateProfile]);

  // Adiciona um amigo pelo código. Retorna { success, error }.
  const addFriendByCode = useCallback((rawCode) => {
    const code = rawCode.trim().toUpperCase();

    if (!code) {
      return { success: false, error: 'Digite um código de amigo.' };
    }
    if (code === profile.friendCode) {
      return { success: false, error: 'Esse é o seu próprio código!' };
    }
    if (friends.some((f) => f.code === code)) {
      return { success: false, error: 'Esse amigo já foi adicionado.' };
    }

    // Sem backend ainda: criamos uma entrada local representando o amigo.
    // Quando houver servidor, troque por uma busca real pelo código.
    const newFriend = {
      code,
      name: `Treinador ${code.slice(0, 4)}`,
      addedAt: Date.now(),
    };

    const updated = [...friends, newFriend];
    setFriends(updated);
    saveFriends(updated);
    return { success: true };
  }, [friends, profile.friendCode]);

  const removeFriend = useCallback((code) => {
    setFriends((prev) => {
      const updated = prev.filter((f) => f.code !== code);
      saveFriends(updated);
      return updated;
    });
  }, []);

  return (
    <UserContext.Provider
      value={{
        profile,
        friends,
        friendsCount: friends.length,
        updateProfile,
        setAvatar,
        regenerateFriendCode,
        addFriendByCode,
        removeFriend,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error('useUser precisa ser usado dentro de um UserProvider');
  }
  return ctx;
}
