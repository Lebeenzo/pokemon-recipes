import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  Platform,
} from 'react-native';
import { RARITIES, RARITY_ORDER } from '../constants/recipes';
import { COLORS, SPACING, RADIUS } from '../constants/theme';
import { generateId } from '../constants/storage';

const POKEMON_OPTIONS = [
  { name: 'Pikachu', id: 25 },
  { name: 'Charmander', id: 4 },
  { name: 'Squirtle', id: 7 },
  { name: 'Bulbasaur', id: 1 },
  { name: 'Eevee', id: 133 },
  { name: 'Jigglypuff', id: 39 },
  { name: 'Mewtwo', id: 150 },
  { name: 'Snorlax', id: 143 },
  { name: 'Gengar', id: 94 },
  { name: 'Charizard', id: 6 },
  { name: 'Blastoise', id: 9 },
  { name: 'Venusaur', id: 3 },
];

const TYPE_OPTIONS = ['Fogo 🔥', 'Água 💧', 'Planta 🌿', 'Elétrico ⚡', 'Normal 🌟', 'Gelo ❄️', 'Psíquico 🔮', 'Sombra 👻'];

export default function CreateRecipeModal({ visible, onClose, onSave }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [cookTime, setCookTime] = useState('');
  const [servings, setServings] = useState('');
  const [selectedPokemon, setSelectedPokemon] = useState(POKEMON_OPTIONS[0]);
  const [selectedRarity, setSelectedRarity] = useState('COMUM');
  const [selectedType, setSelectedType] = useState(TYPE_OPTIONS[0]);
  const [ingredients, setIngredients] = useState('');
  const [steps, setSteps] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!name.trim() || !description.trim()) {
      setError('Nome e descrição são obrigatórios!');
      return;
    }
    setError('');

    const newRecipe = {
      id: generateId(),
      name: name.trim(),
      pokemon: selectedPokemon.name,
      pokemonId: selectedPokemon.id,
      rarity: selectedRarity,
      description: description.trim(),
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${selectedPokemon.id}.png`,
      cookTime: cookTime.trim() || '20 min',
      servings: parseInt(servings) || 2,
      type: selectedType,
      ingredients: ingredients.split('\n').map(i => i.trim()).filter(Boolean),
      steps: steps.split('\n').map(s => s.trim()).filter(Boolean),
    };

    onSave(newRecipe);
    resetForm();
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setCookTime('');
    setServings('');
    setSelectedPokemon(POKEMON_OPTIONS[0]);
    setSelectedRarity('COMUM');
    setSelectedType(TYPE_OPTIONS[0]);
    setIngredients('');
    setSteps('');
    setError('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>✨ Nova Receita Pokémon</Text>
            <TouchableOpacity onPress={handleClose} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Text style={styles.label}>Nome da Receita *</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Ex: Sopa Mágica do Mewtwo"
              placeholderTextColor={COLORS.textMuted}
            />

            <Text style={styles.label}>Descrição *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={description}
              onChangeText={setDescription}
              placeholder="Descreva sua receita pokémon..."
              placeholderTextColor={COLORS.textMuted}
              multiline
              numberOfLines={3}
            />

            <Text style={styles.label}>Pokémon</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
              {POKEMON_OPTIONS.map((p) => (
                <TouchableOpacity
                  key={p.id}
                  style={[styles.chip, selectedPokemon.id === p.id && styles.chipSelected]}
                  onPress={() => setSelectedPokemon(p)}
                >
                  <Text style={[styles.chipText, selectedPokemon.id === p.id && styles.chipTextSelected]}>
                    {p.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.label}>Raridade</Text>
            <View style={styles.rarityRow}>
              {RARITY_ORDER.map((r) => {
                const info = RARITIES[r];
                return (
                  <TouchableOpacity
                    key={r}
                    style={[
                      styles.rarityChip,
                      { borderColor: info.color },
                      selectedRarity === r && { backgroundColor: info.color },
                    ]}
                    onPress={() => setSelectedRarity(r)}
                  >
                    <Text style={[
                      styles.rarityChipText,
                      { color: selectedRarity === r ? '#fff' : info.color },
                    ]}>
                      {info.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.label}>Tipo</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
              {TYPE_OPTIONS.map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[styles.chip, selectedType === t && styles.chipSelected]}
                  onPress={() => setSelectedType(t)}
                >
                  <Text style={[styles.chipText, selectedType === t && styles.chipTextSelected]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={styles.row}>
              <View style={styles.halfField}>
                <Text style={styles.label}>Tempo de Preparo</Text>
                <TextInput
                  style={styles.input}
                  value={cookTime}
                  onChangeText={setCookTime}
                  placeholder="Ex: 30 min"
                  placeholderTextColor={COLORS.textMuted}
                />
              </View>
              <View style={styles.halfField}>
                <Text style={styles.label}>Porções</Text>
                <TextInput
                  style={styles.input}
                  value={servings}
                  onChangeText={setServings}
                  placeholder="Ex: 4"
                  placeholderTextColor={COLORS.textMuted}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <Text style={styles.label}>Ingredientes (um por linha)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={ingredients}
              onChangeText={setIngredients}
              placeholder={'2 colheres de mel\n1 xícara de leite\n...'}
              placeholderTextColor={COLORS.textMuted}
              multiline
              numberOfLines={4}
            />

            <Text style={styles.label}>Modo de Preparo (um passo por linha)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={steps}
              onChangeText={setSteps}
              placeholder={'Misture os ingredientes\nAqueça por 10 min\n...'}
              placeholderTextColor={COLORS.textMuted}
              multiline
              numberOfLines={4}
            />

            <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.85}>
              <Text style={styles.saveButtonText}>⚡ Salvar Receita</Text>
            </TouchableOpacity>

            <View style={{ height: SPACING.xl }} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: COLORS.bgCard,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    maxHeight: '92%',
    borderTopWidth: 2,
    borderColor: COLORS.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
    fontFamily: Platform.OS === 'web' ? '"Georgia", serif' : 'serif',
  },
  closeBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.bgCardAlt,
    borderRadius: RADIUS.full,
  },
  closeBtnText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '700',
  },
  scroll: {
    padding: SPACING.lg,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: SPACING.xs,
    marginTop: SPACING.sm,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: COLORS.bgCardAlt,
    color: COLORS.textPrimary,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    fontSize: 14,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
    paddingTop: SPACING.sm,
  },
  chipRow: {
    flexDirection: 'row',
    marginBottom: SPACING.xs,
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: SPACING.xs,
    backgroundColor: COLORS.bgCardAlt,
  },
  chipSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '33',
  },
  chipText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  chipTextSelected: {
    color: COLORS.primary,
  },
  rarityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  rarityChip: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
  },
  rarityChipText: {
    fontSize: 11,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  halfField: {
    flex: 1,
  },
  errorText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: SPACING.sm,
    padding: SPACING.sm,
    backgroundColor: COLORS.primary + '22',
    borderRadius: RADIUS.md,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
});
