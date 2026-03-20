import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SIZES } from '../constants/theme';

export default function ReviewCard({ review }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{review.name[0]}</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.name}>{review.name}</Text>
          <View style={styles.stars}>
            {[...Array(review.rating)].map((_, i) => (
              <Ionicons key={i} name="star" size={14} color={COLORS.primary} />
            ))}
          </View>
        </View>
        <Text style={styles.date}>{review.date}</Text>
      </View>
      <Text style={styles.text}>{review.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.darkGray,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.lg,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    width: 300,
    marginRight: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${COLORS.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: COLORS.primary,
    fontSize: SIZES.body,
    ...FONTS.bold,
  },
  headerInfo: {
    flex: 1,
  },
  name: {
    color: COLORS.white,
    fontSize: SIZES.caption,
    ...FONTS.semiBold,
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
    marginTop: 2,
  },
  date: {
    color: COLORS.gray,
    fontSize: SIZES.small,
    ...FONTS.regular,
  },
  text: {
    color: COLORS.silver,
    fontSize: SIZES.caption,
    ...FONTS.regular,
    lineHeight: 22,
  },
});
