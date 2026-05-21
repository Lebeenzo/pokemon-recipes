import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RARITIES } from '../constants/recipes';
import { SPACING, RADIUS } from '../constants/theme';

export default function RarityBadge({ rarity, size = 'md' }) {
  const info = RARITIES[rarity] || RARITIES.COMUM;
  const isSmall = size === 'sm';

  return (
    <View style={[styles.badge, { borderColor: info.color, backgroundColor: info.color + '22' }]}>
      <Text style={[styles.stars, isSmall && styles.starsSmall]}>
        {info.emoji}
      </Text>
      <Text style={[styles.label, { color: info.color }, isSmall && styles.labelSmall]}>
        {info.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  stars: {
    fontSize: 10,
  },
  starsSmall: {
    fontSize: 8,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  labelSmall: {
    fontSize: 9,
  },
});
