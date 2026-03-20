import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONTS, SIZES, SHADOWS } from '../constants/theme';
import { PORTFOLIO } from '../constants/data';
import { useStaggeredFadeIn } from '../hooks/useAnimations';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - SIZES.screenPadding * 2 - 12) / 2;

const FILTERS = [
  { id: 'all', label: 'Все' },
  { id: 'Глянцевый', label: 'Глянцевый' },
  { id: 'Матовый', label: 'Матовый' },
  { id: 'Сатиновый', label: 'Сатиновый' },
  { id: 'С фотопечатью', label: 'Фотопечать' },
  { id: 'Двухуровневый', label: 'Многоуровневые' },
];

export default function GalleryScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredPortfolio =
    activeFilter === 'all'
      ? PORTFOLIO
      : PORTFOLIO.filter((p) => p.type === activeFilter);

  const staggerAnims = useStaggeredFadeIn(filteredPortfolio.length, 100, 120);

  const leftColumn = filteredPortfolio.filter((_, i) => i % 2 === 0);
  const rightColumn = filteredPortfolio.filter((_, i) => i % 2 === 1);

  const renderCard = (item, originalIndex) => {
    const anim = staggerAnims[originalIndex] || {};
    return (
      <Animated.View key={item.id} style={anim}>
        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Order')}
        >
          <View style={styles.imageWrap}>
            <Image
              source={{ uri: item.image }}
              style={styles.cardImage}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['transparent', 'rgba(10,10,26,0.85)']}
              style={styles.imageOverlay}
            />
            <View style={styles.typeBadge}>
              <Text style={styles.typeBadgeText}>{item.type}</Text>
            </View>
          </View>
          <View style={styles.cardInfo}>
            <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
            <View style={styles.cardMeta}>
              <Ionicons name="expand-outline" size={14} color={COLORS.primary} />
              <Text style={styles.cardArea}>{item.area}</Text>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.accentLight, COLORS.dark]}
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <Text style={styles.headerTitle}>Портфолио</Text>
        <Text style={styles.headerSubtitle}>Наши выполненные работы</Text>
      </LinearGradient>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersRow}
        style={styles.filtersContainer}
      >
        {FILTERS.map((filter) => {
          const active = activeFilter === filter.id;
          return (
            <TouchableOpacity
              key={filter.id}
              style={[styles.filterChip, active && styles.filterChipActive]}
              onPress={() => setActiveFilter(filter.id)}
              activeOpacity={0.7}
            >
              <Text style={[styles.filterText, active && styles.filterTextActive]}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.grid}>
          <View style={styles.column}>
            {leftColumn.map((item) => {
              const origIdx = filteredPortfolio.indexOf(item);
              return renderCard(item, origIdx);
            })}
          </View>
          <View style={[styles.column, { marginTop: 24 }]}>
            {rightColumn.map((item) => {
              const origIdx = filteredPortfolio.indexOf(item);
              return renderCard(item, origIdx);
            })}
          </View>
        </View>

        <View style={styles.statsBanner}>
          <LinearGradient
            colors={[COLORS.gradientStart, COLORS.gradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.statsBannerGradient}
          >
            {[
              { value: '500+', label: 'проектов' },
              { value: '98%', label: 'довольны' },
              { value: '7 лет', label: 'опыт' },
            ].map((stat, i) => (
              <View key={i} style={styles.statItem}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </LinearGradient>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.dark,
  },
  header: {
    paddingHorizontal: SIZES.screenPadding,
    paddingBottom: 24,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: SIZES.h1,
    ...FONTS.bold,
  },
  headerSubtitle: {
    color: COLORS.lightGray,
    fontSize: SIZES.caption,
    ...FONTS.regular,
    marginTop: 4,
  },

  filtersContainer: {
    maxHeight: 50,
  },
  filtersRow: {
    paddingHorizontal: SIZES.screenPadding,
    gap: 8,
    paddingBottom: 4,
  },
  filterChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.darkGray,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  filterChipActive: {
    backgroundColor: 'rgba(201,168,76,0.12)',
    borderColor: COLORS.primary,
  },
  filterText: {
    color: COLORS.lightGray,
    fontSize: SIZES.caption,
    ...FONTS.medium,
  },
  filterTextActive: {
    color: COLORS.primary,
  },

  content: {
    paddingHorizontal: SIZES.screenPadding,
    paddingTop: SIZES.md,
  },
  grid: {
    flexDirection: 'row',
    gap: 12,
  },
  column: {
    flex: 1,
    gap: 12,
  },

  card: {
    backgroundColor: COLORS.darkGray,
    borderRadius: SIZES.borderRadius,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    ...SHADOWS.small,
  },
  imageWrap: {
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: 160,
  },
  imageOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 60,
  },
  typeBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(10,10,26,0.7)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(201,168,76,0.25)',
  },
  typeBadgeText: {
    color: COLORS.primaryLight,
    fontSize: 10,
    ...FONTS.semiBold,
  },
  cardInfo: {
    padding: 14,
  },
  cardTitle: {
    color: COLORS.white,
    fontSize: SIZES.caption,
    ...FONTS.semiBold,
    marginBottom: 8,
  },
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cardArea: {
    color: COLORS.primary,
    fontSize: SIZES.small,
    ...FONTS.medium,
  },

  statsBanner: {
    marginTop: 28,
  },
  statsBannerGradient: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderRadius: SIZES.borderRadius,
    padding: 24,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    color: COLORS.white,
    fontSize: SIZES.h3,
    ...FONTS.bold,
  },
  statLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: SIZES.small,
    ...FONTS.regular,
    marginTop: 4,
  },
});
