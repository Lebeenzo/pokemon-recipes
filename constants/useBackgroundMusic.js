import { useEffect, useRef, useState, useCallback } from 'react';
import { Platform } from 'react-native';

// ─────────────────────────────────────────────
//  Web: usa a API nativa de Audio do browser
//  O src é resolvido pelo Metro como asset URL
// ─────────────────────────────────────────────
function useWebAudio(assetModule) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let src;
    try {
      // Em dev/prod o Metro expõe o asset como URL via require()
      src = assetModule;
      if (typeof src === 'number') {
        // require() retorna um número (asset id) no RN — resolve via Asset
        const { Asset } = require('expo-asset');
        const asset = Asset.fromModule(assetModule);
        asset.downloadAsync().then(() => {
          if (!asset.localUri && !asset.uri) return;
          const url = asset.localUri || asset.uri;
          const audio = new window.Audio(url);
          audio.loop = true;
          audio.volume = 0.35;
          audio.addEventListener('canplaythrough', () => setReady(true));
          audioRef.current = audio;
        });
        return () => { audioRef.current?.pause(); };
      }
    } catch {}

    // Fallback: src é string direta
    if (!src || typeof src !== 'string') return;
    const audio = new window.Audio(src);
    audio.loop = true;
    audio.volume = 0.35;
    audio.addEventListener('canplaythrough', () => setReady(true));
    audioRef.current = audio;

    return () => {
      audioRef.current?.pause();
      if (audioRef.current) audioRef.current.src = '';
    };
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      audio.pause();
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!ready || !audioRef.current) return;
    audioRef.current.play()
      .then(() => setPlaying(true))
      .catch(() => {});
  }, [ready]);

  return { playing, toggle, ready };
}

// ─────────────────────────────────────────────
//  Mobile: usa expo-av
// ─────────────────────────────────────────────
function useMobileAudio() {
  const soundRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        let asset;
        try { asset = require('../assets/bgm.mp3'); } catch { return; }
        const { Audio } = await import('expo-av');
        await Audio.setAudioModeAsync({ playsInSilentModeIOS: true, staysActiveInBackground: true });
        const { sound } = await Audio.Sound.createAsync(asset, { isLooping: true, volume: 0.35, shouldPlay: true });
        if (mounted) { soundRef.current = sound; setReady(true); setPlaying(true); }
      } catch {}
    }
    load();
    return () => { mounted = false; soundRef.current?.unloadAsync(); };
  }, []);

  const toggle = useCallback(async () => {
    const sound = soundRef.current;
    if (!sound) return;
    const status = await sound.getStatusAsync();
    if (status.isPlaying) { await sound.pauseAsync(); setPlaying(false); }
    else { await sound.playAsync(); setPlaying(true); }
  }, []);

  return { playing, toggle, ready };
}

export function useBackgroundMusic(assetModule) {
  if (Platform.OS === 'web') {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    return useWebAudio(assetModule);
  }
  // eslint-disable-next-line react-hooks/rules-of-hooks
  return useMobileAudio();
}
