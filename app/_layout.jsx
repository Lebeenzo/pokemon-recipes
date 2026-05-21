import React, { createContext, useContext } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet, Platform } from 'react-native';
import { COLORS } from '../constants/theme';
import { useBackgroundMusic } from '../constants/useBackgroundMusic';

// Contexto global de música — qualquer tela pode ler { playing, toggle, ready }
export const MusicContext = createContext({ playing: false, toggle: () => {}, ready: false });
export const useMusic = () => useContext(MusicContext);

// Fonte do áudio: coloque seu arquivo em assets/bgm.mp3
// Na web usamos a URL relativa; no mobile usamos require()
const AUDIO_SRC = Platform.OS === 'web'
  ? '/assets/bgm.mp3'
  : require('../assets/bgm.mp3');

export default function RootLayout() {
  const music = useBackgroundMusic(AUDIO_SRC);

  return (
    <MusicContext.Provider value={music}>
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
    </MusicContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
});
