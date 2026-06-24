import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  FlatList,
  StyleSheet,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useUser } from '../context/UserContext';
import { COLORS, SPACING, RADIUS } from '../constants/theme';
import { AVATAR_POKEMON, getAvatarSpriteUrl } from '../constants/avatars';
import { useMusic } from './_layout';

export default function ProfileScreen() {
  const { width } = useWindowDimensions();
  const { playing, toggle, ready } = useMusic();
  const router = useRouter();
  const {
    profile,
    friends,
    friendsCount,
    updateProfile,
    setAvatar,
    regenerateFriendCode,
    addFriendByCode,
    removeFriend,
  } = useUser();

  const [codeInput, setCodeInput] = useState('');
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', message }
  const [copied, setCopied] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const [avatarPickerVisible, setAvatarPickerVisible] = useState(false);

  const isWide = width >= 768;

  const handleSelectAvatar = (pokemonId) => {
    setAvatar(pokemonId);
    setAvatarPickerVisible(false);
  };

  const startEditingName = () => {
    setNameInput(profile.name);
    setEditingName(true);
  };

  const saveName = () => {
    const trimmed = nameInput.trim();
    if (trimmed) {
      updateProfile({ name: trimmed });
    }
    setEditingName(false);
  };

  const handleAddFriend = () => {
    const result = addFriendByCode(codeInput);
    if (result.success) {
      setFeedback({ type: 'success', message: 'Amigo adicionado com sucesso! 🎉' });
      setCodeInput('');
    } else {
      setFeedback({ type: 'error', message: result.error });
    }
  };

  const handleCopyCode = async () => {
    if (Platform.OS === 'web' && navigator.clipboard) {
      await navigator.clipboard.writeText(profile.friendCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else {
      // No mobile, usamos o próprio Share como forma rápida de "copiar/enviar" o código
      try {
        const { Share } = require('react-native');
        await Share.share({ message: `Adicione-me no Receitas Pokémon! Meu código: ${profile.friendCode}` });
      } catch {}
    }
  };

  return (
    <View style={styles.container}>
      <Navbar title="Perfil" playing={playing} onToggleMusic={toggle} musicReady={ready} />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Back */}
          <TouchableOpacity style={styles.backRow} onPress={() => router.back()}>
            <Text style={styles.backText}>← Todas as Receitas</Text>
          </TouchableOpacity>

          {/* Card do usuário */}
          <View style={[styles.userCard, isWide && styles.userCardWide]}>
            <TouchableOpacity
              onPress={() => setAvatarPickerVisible(true)}
              activeOpacity={0.8}
              style={styles.avatarCircle}
              accessibilityLabel="Trocar foto de perfil"
            >
              {Platform.OS === 'web' ? (
                <img
                  src={getAvatarSpriteUrl(profile.avatarPokemonId)}
                  alt="Avatar"
                  style={{ width: 64, height: 64, objectFit: 'contain', imageRendering: 'pixelated' }}
                />
              ) : (
                <Image
                  source={{ uri: getAvatarSpriteUrl(profile.avatarPokemonId) }}
                  style={styles.avatarImage}
                  resizeMode="contain"
                />
              )}
              <View style={styles.avatarEditBadge}>
                <Text style={styles.avatarEditBadgeText}>✏️</Text>
              </View>
            </TouchableOpacity>

            {editingName ? (
              <View style={styles.nameEditRow}>
                <TextInput
                  style={styles.nameInput}
                  value={nameInput}
                  onChangeText={setNameInput}
                  autoFocus
                  maxLength={30}
                  onSubmitEditing={saveName}
                  onBlur={saveName}
                  placeholder="Seu nome de Treinador"
                  placeholderTextColor={COLORS.textMuted}
                />
                <TouchableOpacity onPress={saveName} style={styles.saveNameBtn} activeOpacity={0.8}>
                  <Text style={styles.saveNameBtnText}>✓</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity onPress={startEditingName} activeOpacity={0.7} style={styles.nameRow}>
                <Text style={styles.userName}>{profile.name}</Text>
                <Text style={styles.editPencil}>✏️</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Card do código de amigo */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🔑 Seu código de amigo</Text>
            <Text style={styles.sectionSub}>
              Compartilhe este código para que outros Treinadores possam te adicionar.
            </Text>

            <View style={styles.codeRow}>
              <View style={styles.codeBox}>
                <Text style={styles.codeText}>{profile.friendCode}</Text>
              </View>
              <TouchableOpacity style={styles.codeActionBtn} onPress={handleCopyCode} activeOpacity={0.8}>
                <Text style={styles.codeActionBtnText}>{copied ? '✓ Copiado' : '📋 Copiar'}</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={regenerateFriendCode} style={styles.regenerateRow}>
              <Text style={styles.regenerateText}>🔄 Gerar novo código</Text>
            </TouchableOpacity>
          </View>

          {/* Card de adicionar amigo */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>➕ Adicionar amigo</Text>
            <Text style={styles.sectionSub}>
              Digite o código de amigo de outro Treinador para adicioná-lo.
            </Text>

            <View style={styles.addFriendRow}>
              <TextInput
                style={styles.input}
                placeholder="Ex: PIKA-3821"
                placeholderTextColor={COLORS.textMuted}
                value={codeInput}
                onChangeText={(text) => {
                  setCodeInput(text);
                  if (feedback) setFeedback(null);
                }}
                autoCapitalize="characters"
                autoCorrect={false}
                onSubmitEditing={handleAddFriend}
              />
              <TouchableOpacity style={styles.addBtn} onPress={handleAddFriend} activeOpacity={0.85}>
                <Text style={styles.addBtnText}>Adicionar</Text>
              </TouchableOpacity>
            </View>

            {feedback && (
              <Text
                style={[
                  styles.feedbackText,
                  { color: feedback.type === 'success' ? '#4CAF50' : '#ff6b6b' },
                ]}
              >
                {feedback.message}
              </Text>
            )}
          </View>

          {/* Lista de amigos */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              👥 Amigos {friendsCount > 0 ? `(${friendsCount})` : ''}
            </Text>

            {friendsCount === 0 ? (
              <Text style={styles.emptyFriendsText}>
                Você ainda não adicionou nenhum amigo. Use o código de alguém acima para começar!
              </Text>
            ) : (
              <View style={styles.friendsList}>
                {friends.map((friend) => (
                  <View key={friend.code} style={styles.friendRow}>
                    <View style={styles.friendAvatar}>
                      <Text style={styles.friendAvatarText}>🧑‍🍳</Text>
                    </View>
                    <View style={styles.friendInfo}>
                      <Text style={styles.friendName}>{friend.name}</Text>
                      <Text style={styles.friendCode}>{friend.code}</Text>
                    </View>
                    <TouchableOpacity
                      style={styles.removeFriendBtn}
                      onPress={() => removeFriend(friend.code)}
                      activeOpacity={0.8}
                      accessibilityLabel="Remover amigo"
                    >
                      <Text style={styles.removeFriendBtnText}>✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>

        <Footer />
      </ScrollView>

      {/* Modal de seleção de avatar */}
      <Modal
        visible={avatarPickerVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setAvatarPickerVisible(false)}
      >
        <View style={styles.avatarModalOverlay}>
          <View style={styles.avatarModalBox}>
            <Text style={styles.avatarModalTitle}>Escolha seu Pokémon</Text>
            <Text style={styles.avatarModalSub}>Toque em um sprite para usá-lo como foto de perfil</Text>

            <FlatList
              data={AVATAR_POKEMON}
              keyExtractor={(item) => String(item.id)}
              numColumns={4}
              contentContainerStyle={styles.avatarGrid}
              renderItem={({ item }) => {
                const selected = item.id === profile.avatarPokemonId;
                return (
                  <TouchableOpacity
                    style={[styles.avatarOption, selected && styles.avatarOptionSelected]}
                    onPress={() => handleSelectAvatar(item.id)}
                    activeOpacity={0.8}
                    accessibilityLabel={item.name}
                  >
                    {Platform.OS === 'web' ? (
                      <img
                        src={getAvatarSpriteUrl(item.id)}
                        alt={item.name}
                        style={{ width: 48, height: 48, objectFit: 'contain', imageRendering: 'pixelated' }}
                      />
                    ) : (
                      <Image
                        source={{ uri: getAvatarSpriteUrl(item.id) }}
                        style={styles.avatarOptionImage}
                        resizeMode="contain"
                      />
                    )}
                  </TouchableOpacity>
                );
              }}
            />

            <TouchableOpacity
              style={styles.avatarModalCloseBtn}
              onPress={() => setAvatarPickerVisible(false)}
              activeOpacity={0.8}
            >
              <Text style={styles.avatarModalCloseBtnText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    padding: SPACING.lg,
    gap: SPACING.lg,
  },
  backRow: {
    paddingBottom: SPACING.sm,
  },
  backText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // Card do usuário
  userCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.xs,
  },
  userCardWide: {
    maxWidth: 480,
    alignSelf: 'center',
    width: '100%',
  },
  avatarCircle: {
    width: 88,
    height: 88,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.bgCardAlt,
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
    position: 'relative',
    overflow: 'visible',
  },
  avatarImage: {
    width: 64,
    height: 64,
  },
  avatarEditBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 26,
    height: 26,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    borderWidth: 2,
    borderColor: COLORS.bgCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEditBadgeText: {
    fontSize: 11,
  },
  userName: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.textPrimary,
    fontFamily: Platform.OS === 'web' ? '"Georgia", serif' : 'serif',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  editPencil: {
    fontSize: 13,
    opacity: 0.7,
  },
  nameEditRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    width: '100%',
    maxWidth: 280,
  },
  nameInput: {
    flex: 1,
    backgroundColor: COLORS.bgInput,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  saveNameBtn: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveNameBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
  },

  // Seções genéricas
  section: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  sectionSub: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 19,
  },

  // Código de amigo
  codeRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  codeBox: {
    flex: 1,
    backgroundColor: COLORS.bgInput,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    paddingVertical: SPACING.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  codeText: {
    color: COLORS.gold,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 2,
  },
  codeActionBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  codeActionBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },
  regenerateRow: {
    alignSelf: 'flex-start',
    marginTop: SPACING.xs,
  },
  regenerateText: {
    color: COLORS.textMuted,
    fontSize: 12,
    textDecorationLine: 'underline',
  },

  // Adicionar amigo
  addFriendRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.bgInput,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    color: COLORS.textPrimary,
    fontSize: 15,
    letterSpacing: 1,
  },
  addBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 14,
  },
  feedbackText: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },

  // Lista de amigos
  emptyFriendsText: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontStyle: 'italic',
    lineHeight: 19,
  },
  friendsList: {
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  friendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.bgCardAlt,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  friendAvatar: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.bgInput,
    alignItems: 'center',
    justifyContent: 'center',
  },
  friendAvatarText: {
    fontSize: 18,
  },
  friendInfo: {
    flex: 1,
  },
  friendName: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  friendCode: {
    color: COLORS.textMuted,
    fontSize: 11,
    letterSpacing: 0.5,
  },
  removeFriendBtn: {
    width: 28,
    height: 28,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(255,77,77,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeFriendBtnText: {
    color: '#ff6b6b',
    fontSize: 13,
    fontWeight: '700',
  },

  // Modal de seleção de avatar
  avatarModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  avatarModalBox: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    width: '100%',
    maxWidth: 420,
    maxHeight: '80%',
    alignItems: 'center',
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...Platform.select({
      web: { boxShadow: '0 8px 40px rgba(0,0,0,0.6)' },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 12,
      },
    }),
  },
  avatarModalTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.textPrimary,
    fontFamily: Platform.OS === 'web' ? '"Georgia", serif' : 'serif',
  },
  avatarModalSub: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  avatarGrid: {
    gap: SPACING.sm,
  },
  avatarOption: {
    width: 64,
    height: 64,
    margin: SPACING.xs,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.bgCardAlt,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarOptionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '22',
  },
  avatarOptionImage: {
    width: 48,
    height: 48,
  },
  avatarModalCloseBtn: {
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  avatarModalCloseBtnText: {
    color: COLORS.textSecondary,
    fontWeight: '700',
    fontSize: 14,
  },
});
