import { useEffect, useRef, useState, useCallback } from 'react';
import { Platform } from 'react-native';

// ─────────────────────────────────────────────
//  Web: usa a API nativa de Audio do browser
// ─────────────────────────────────────────────
function useWebAudio(src) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const audio = new window.Audio(src);
    audio.loop = true;
    audio.volume = 0.35;
    audio.addEventListener('canplaythrough', () => setReady(true));
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, [src]);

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

  // Tenta autoplay ao carregar (navegadores modernos bloqueiam sem interação,
  // mas tentamos assim mesmo — se falhar, o usuário clica no botão da Navbar)
  useEffect(() => {
    if (!ready || !audioRef.current) return;
    audioRef.current.play()
      .then(() => setPlaying(true))
      .catch(() => {
        // Bloqueado pelo browser — aguarda interação do usuário
      });
  }, [ready]);

  return { playing, toggle, ready };
}

// ─────────────────────────────────────────────
//  Mobile: usa expo-av
// ─────────────────────────────────────────────
function useMobileAudio(src) {
  const soundRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const { Audio } = await import('expo-av');
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: true,
        });
        const { sound } = await Audio.Sound.createAsync(src, {
          isLooping: true,
          volume: 0.35,
          shouldPlay: true,
        });
        if (mounted) {
          soundRef.current = sound;
          setReady(true);
          setPlaying(true);
        }
      } catch (e) {
        console.warn('Erro ao carregar áudio:', e);
      }
    }

    load();

    return () => {
      mounted = false;
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);

  const toggle = useCallback(async () => {
    const sound = soundRef.current;
    if (!sound) return;
    const status = await sound.getStatusAsync();
    if (status.isPlaying) {
      await sound.pauseAsync();
      setPlaying(false);
    } else {
      await sound.playAsync();
      setPlaying(true);
    }
  }, []);

  return { playing, toggle, ready };
}

// ─────────────────────────────────────────────
//  Export unificado — escolhe o hook certo
// ─────────────────────────────────────────────
export function useBackgroundMusic(src) {
  if (Platform.OS === 'web') {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    return useWebAudio(src);
  }
  // eslint-disable-next-line react-hooks/rules-of-hooks
  return useMobileAudio(src);
}
