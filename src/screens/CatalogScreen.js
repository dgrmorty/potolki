import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONTS, SIZES, SHADOWS } from '../constants/theme';
import { CEILING_TYPES } from '../constants/data';
import { useFadeIn, useStaggeredFadeIn } from '../hooks/useAnimations';

const { width } = Dimensions.get('window');

function CatalogCard({ item, isExpanded, onToggle, onCalculate, onOrder, animStyle }) {
  const expandAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(expandAnim, {
      toValue: isExpanded ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [isExpanded]);

  const expandHeight = expandAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 220],
  });

  const expandOpacity = expandAnim.interpolate({
    inputRange: [0, 0.4, 1],
    outputRange: [0, 0, 1],
  });

  const chevronRotate = expandAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <Animated.View style={[styles.card, animStyle]}>
      <TouchableOpacity activeOpacity={0.92} onPress={onToggle}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: item.image }} style={styles.cardImage} />
          <LinearGradient
            colors={['transparent', 'rgba(10,10,26,0.85)']}
            style={styles.imageOverlay}
          />
          <View style={styles.imageTopRow}>
            <View style={styles.iconCircle}>
              <Ionicons name={item.icon} size={22} color={COLORS.white} />
            </View>
            <View style={styles.priceTag}>
              <Text style={styles.priceFrom}>от</Text>
              <Text style={styles.priceValue}>{item.priceFrom}</Text>
              <Text style={styles.priceUnit}>{item.priceUnit}</Text>
            </View>
          </View>
        </View>

        <View style={styles.cardBody}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardSubtitle}>{item.subtitle}</Text>

          <View style={styles.featuresRow}>
            {item.features.map((f, i) => (
              <View key={i} style={styles.featurePill}>
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.expandToggle}>
          <Animated.View style={{ transform: [{ rotate: chevronRotate }] }}>
            <Ionicons name="chevron-down" size={20} color={COLORS.lightGray} />
          </Animated.View>
        </View>
      </TouchableOpacity>

      <Animated.View
        style={[
          styles.expandedWrapper,
          { height: expandHeight, opacity: expandOpacity },
        ]}
      >
        <View style={styles.expandedContent}>
          <Text style={styles.description}>{item.description}</Text>
          <View style={styles.expandedActions}>
            <TouchableOpacity activeOpacity={0.85} onPress={onCalculate}>
              <LinearGradient
                colors={[COLORS.gradientStart, COLORS.gradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.btnPrimary}
              >
                <Ionicons name="calculator-outline" size={18} color={COLORS.white} />
                <Text style={styles.btnPrimaryText}>Рассчитать</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={onOrder}
              style={styles.btnOutline}
            >
              <Ionicons name="cart-outline" size={18} color={COLORS.primary} />
              <Text style={styles.btnOutlineText}>Заказать</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

export default function CatalogScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [expandedId, setExpandedId] = useState(null);

  const headerAnim = useFadeIn(0, 500);
  const cardAnims = useStaggeredFadeIn(CEILING_TYPES.length, 200, 120);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <View style={styles.container}>
      <Animated.View style={headerAnim}>
        <LinearGradient
          colors={[COLORS.accentLight, COLORS.dark]}
          style={[styles.header, { paddingTop: insets.top + 10 }]}
        >
          <Text style={styles.headerTitle}>Каталог</Text>
          <Text style={styles.headerSubtitle}>Выберите идеальный потолок</Text>
        </LinearGradient>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {CEILING_TYPES.map((item, index) => (
          <CatalogCard
            key={item.id}
            item={item}
            isExpanded={expandedId === item.id}
            onToggle={() => toggleExpand(item.id)}
            onCalculate={() => navigation.navigate('Calculator')}
            onOrder={() => navigation.navigate('Order')}
            animStyle={cardAnims[index]}
          />
        ))}
        <View style={{ height: 120 }} />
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
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    color: COLORS.lightGray,
    fontSize: SIZES.caption,
    ...FONTS.regular,
    marginTop: 4,
  },
  content: {
    paddingHorizontal: SIZES.screenPadding,
    paddingTop: SIZES.md,
  },

  card: {
    backgroundColor: COLORS.darkGray,
    borderRadius: SIZES.borderRadiusLg,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    ...SHADOWS.medium,
  },
  imageContainer: {
    height: 180,
    width: '100%',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  imageTopRow: {
    position: 'absolute',
    top: 14,
    left: 14,
    right: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  priceTag: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 3,
    backgroundColor: 'rgba(10,10,26,0.65)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(201,168,76,0.3)',
  },
  priceFrom: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: SIZES.small,
    ...FONTS.regular,
  },
  priceValue: {
    color: COLORS.primary,
    fontSize: SIZES.h3,
    ...FONTS.bold,
  },
  priceUnit: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 10,
    ...FONTS.regular,
  },

  cardBody: {
    paddingHorizontal: SIZES.lg,
    paddingTop: 16,
    paddingBottom: 8,
  },
  cardTitle: {
    color: COLORS.white,
    fontSize: SIZES.h2,
    ...FONTS.bold,
    letterSpacing: -0.3,
  },
  cardSubtitle: {
    color: COLORS.lightGray,
    fontSize: SIZES.caption,
    ...FONTS.regular,
    marginTop: 3,
  },
  featuresRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
  },
  featurePill: {
    backgroundColor: 'rgba(201,168,76,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(201,168,76,0.2)',
  },
  featureText: {
    color: COLORS.silver,
    fontSize: SIZES.small,
    ...FONTS.medium,
  },

  expandToggle: {
    alignItems: 'center',
    paddingVertical: 10,
  },

  expandedWrapper: {
    overflow: 'hidden',
  },
  expandedContent: {
    paddingHorizontal: SIZES.lg,
    paddingTop: 4,
    paddingBottom: SIZES.lg,
  },
  description: {
    color: COLORS.silver,
    fontSize: SIZES.caption,
    ...FONTS.regular,
    lineHeight: 22,
    marginBottom: 20,
  },
  expandedActions: {
    gap: 12,
  },

  btnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.gold,
  },
  btnPrimaryText: {
    color: COLORS.white,
    fontSize: SIZES.body,
    ...FONTS.semiBold,
  },
  btnOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: SIZES.borderRadius,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(201,168,76,0.06)',
  },
  btnOutlineText: {
    color: COLORS.primary,
    fontSize: SIZES.body,
    ...FONTS.semiBold,
  },
});
