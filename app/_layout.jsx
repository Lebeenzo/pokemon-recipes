import React, { createContext, useContext, useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet, Platform } from 'react-native';
import { COLORS } from '../constants/theme';
import { useBackgroundMusic } from '../constants/useBackgroundMusic';
import { FavoritesProvider } from '../context/FavoritesContext';
import { UserProvider } from '../context/UserContext';

export const MusicContext = createContext({ playing: false, toggle: () => {}, ready: false });
export const useMusic = () => useContext(MusicContext);

let AUDIO_ASSET = null;
try { AUDIO_ASSET = require('../assets/bgm.mp3'); } catch {}

export default function RootLayout() {
  const music = useBackgroundMusic(AUDIO_ASSET);

  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.title = 'Receitas Pokémon';
    }
  }, []);

  return (
    <MusicContext.Provider value={music}>
      <FavoritesProvider>
        <UserProvider>
          <View style={styles.container}>
            <StatusBar style="light" />
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: COLORS.bg },
                animation: 'slide_from_right',
              }}
            />
          </View>
        </UserProvider>
      </FavoritesProvider>
    </MusicContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
});
