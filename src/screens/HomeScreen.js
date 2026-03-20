import React from 'react';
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
import {
  SERVICES,
  ADVANTAGES,
  REVIEWS,
  CEILING_TYPES,
  IMAGES,
} from '../constants/data';
import {
  useFadeIn,
  useStaggeredFadeIn,
  useScalePress,
} from '../hooks/useAnimations';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const heroFade = useFadeIn(200, 700);
  const heroTitleFade = useFadeIn(400, 700);
  const heroButtonsFade = useFadeIn(600, 700);
  const heroStatsFade = useFadeIn(800, 700);
  const serviceAnims = useStaggeredFadeIn(SERVICES.length, 200, 120);
  const calcPress = useScalePress();
  const catalogPress = useScalePress();
  const ctaPress = useScalePress();

  const renderSectionHeader = (title, subtitle, actionText, onAction) => (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionHeaderLeft}>
        <View style={styles.sectionAccentBar} />
        <View>
          <Text style={styles.sectionTitle}>{title}</Text>
          {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {actionText && (
        <TouchableOpacity onPress={onAction} activeOpacity={0.7}>
          <Text style={styles.sectionAction}>{actionText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  const renderHero = () => (
    <View style={styles.hero}>
      <Image
        source={{ uri: IMAGES.heroBg }}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />
      <LinearGradient
        colors={['rgba(10,10,26,0.55)', 'rgba(10,10,26,0.85)', COLORS.dark]}
        style={StyleSheet.absoluteFillObject}
      />

      <View style={[styles.heroContent, { paddingTop: insets.top + 24 }]}>
        <Animated.View style={heroFade}>
          <View style={styles.badge}>
            <Ionicons name="diamond" size={13} color={COLORS.primary} />
            <Text style={styles.badgeText}>PREMIUM QUALITY</Text>
          </View>
        </Animated.View>

        <Animated.View style={heroTitleFade}>
          <Text style={styles.heroTitle}>Натяжные потолки</Text>
          <Text style={styles.heroAccent}>в Минске</Text>
          <Text style={styles.heroSubtitle}>
            Премиальные решения для вашего интерьера{'\n'}от 25 BYN/м²
          </Text>
        </Animated.View>

        <Animated.View style={heroButtonsFade}>
          <View style={styles.heroButtons}>
            <Animated.View style={{ transform: [{ scale: calcPress.scale }] }}>
              <TouchableOpacity
                activeOpacity={0.9}
                onPressIn={calcPress.onPressIn}
                onPressOut={calcPress.onPressOut}
                onPress={() => navigation.navigate('Calculator')}
              >
                <LinearGradient
                  colors={[COLORS.gradientStart, COLORS.gradientEnd]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.primaryButton}
                >
                  <Ionicons name="calculator-outline" size={20} color={COLORS.white} />
                  <Text style={styles.primaryButtonText}>Рассчитать стоимость</Text>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>

            <Animated.View style={{ transform: [{ scale: catalogPress.scale }] }}>
              <TouchableOpacity
                style={styles.outlineButton}
                activeOpacity={0.9}
                onPressIn={catalogPress.onPressIn}
                onPressOut={catalogPress.onPressOut}
                onPress={() => navigation.navigate('Catalog')}
              >
                <Ionicons name="grid-outline" size={18} color={COLORS.primary} />
                <Text style={styles.outlineButtonText}>Каталог</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </Animated.View>

        <Animated.View style={heroStatsFade}>
          <View style={styles.statsRow}>
            {[
              { value: '2000+', label: 'клиентов' },
              { value: '15 лет', label: 'гарантия' },
              { value: '1 день', label: 'монтаж' },
            ].map((stat, i) => (
              <View key={i} style={styles.statItem}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </Animated.View>
      </View>
    </View>
  );

  const renderServices = () => (
    <View style={styles.section}>
      {renderSectionHeader('Наши услуги', 'Полный цикл работ под ключ')}
      <View style={styles.servicesGrid}>
        {SERVICES.map((service, index) => (
          <Animated.View
            key={service.id}
            style={[styles.serviceCard, serviceAnims[index]]}
          >
            <View style={styles.serviceCardGlow} />
            <View style={styles.serviceIconWrap}>
              <Ionicons name={service.icon} size={24} color={COLORS.primary} />
            </View>
            <Text style={styles.serviceTitle}>{service.title}</Text>
            <Text style={styles.serviceSubtitle}>{service.description}</Text>
          </Animated.View>
        ))}
      </View>
    </View>
  );

  const renderPopularTypes = () => (
    <View style={styles.section}>
      {renderSectionHeader('Популярные решения', 'Выберите тип потолка', 'Все', () =>
        navigation.navigate('Catalog'),
      )}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: SIZES.screenPadding }}
      >
        {CEILING_TYPES.slice(0, 4).map((item, index) => (
          <Animated.View key={item.id} style={{ opacity: 1 }}>
            <TouchableOpacity
              style={styles.typeCard}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('Catalog')}
            >
              <Image
                source={{ uri: item.image }}
                style={StyleSheet.absoluteFillObject}
                resizeMode="cover"
              />
              <LinearGradient
                colors={['transparent', 'rgba(10,10,26,0.6)', 'rgba(10,10,26,0.95)']}
                style={styles.typeOverlay}
              >
                <Ionicons
                  name={item.icon}
                  size={28}
                  color={COLORS.primary}
                  style={{ marginBottom: 8 }}
                />
                <View style={styles.typeInfo}>
                  <Text style={styles.typeTitle}>{item.title}</Text>
                  <Text style={styles.typeSubtitle}>{item.subtitle}</Text>
                </View>
                <View style={styles.typePricePill}>
                  <Text style={styles.typePriceText}>от {item.priceFrom} BYN/м²</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );

  const renderAdvantages = () => (
    <View style={styles.section}>
      {renderSectionHeader('Почему мы', 'Преимущества работы с нами')}
      <View style={styles.advantagesGrid}>
        {ADVANTAGES.map((adv) => (
          <View key={adv.id} style={styles.advCard}>
            <View style={styles.advIconWrap}>
              <Ionicons name={adv.icon} size={22} color={COLORS.primary} />
            </View>
            <Text style={styles.advTitle}>{adv.title}</Text>
            <Text style={styles.advDesc}>{adv.desc}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  const renderReviews = () => (
    <View style={styles.section}>
      {renderSectionHeader('Отзывы', 'Что говорят наши клиенты')}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: SIZES.screenPadding }}
      >
        {REVIEWS.map((review) => (
          <View key={review.id} style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <View style={styles.reviewAvatar}>
                <Text style={styles.reviewAvatarText}>
                  {review.name.charAt(0)}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.reviewName}>{review.name}</Text>
                <View style={styles.reviewStars}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Ionicons key={i} name="star" size={14} color={COLORS.primary} />
                  ))}
                </View>
              </View>
              <Text style={styles.reviewDate}>{review.date}</Text>
            </View>
            <Text style={styles.reviewText}>{review.text}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  const renderCTA = () => (
    <View style={styles.ctaSection}>
      <LinearGradient
        colors={[COLORS.gradientStart, COLORS.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.ctaGradient}
      >
        <View style={styles.ctaIconWrap}>
          <Ionicons name="call-outline" size={32} color={COLORS.white} />
        </View>
        <Text style={styles.ctaTitle}>Бесплатная консультация</Text>
        <Text style={styles.ctaSubtitle}>
          Оставьте заявку и мы перезвоним{'\n'}в течение 15 минут
        </Text>
        <Animated.View style={{ transform: [{ scale: ctaPress.scale }] }}>
          <TouchableOpacity
            style={styles.ctaButton}
            activeOpacity={0.85}
            onPressIn={ctaPress.onPressIn}
            onPressOut={ctaPress.onPressOut}
            onPress={() => navigation.navigate('Order')}
          >
            <Text style={styles.ctaButtonText}>Оставить заявку</Text>
            <Ionicons name="arrow-forward" size={18} color={COLORS.primary} />
          </TouchableOpacity>
        </Animated.View>
      </LinearGradient>
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      bounces={false}
    >
      {renderHero()}
      {renderServices()}
      {renderPopularTypes()}
      {renderAdvantages()}
      {renderReviews()}
      {renderCTA()}
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.dark,
  },

  /* ──── Hero ──── */
  hero: {
    minHeight: 520,
    position: 'relative',
    overflow: 'hidden',
  },
  heroContent: {
    paddingHorizontal: SIZES.screenPadding,
    paddingBottom: 40,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    backgroundColor: 'rgba(201,168,76,0.12)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(201,168,76,0.25)',
    marginBottom: 24,
  },
  badgeText: {
    color: COLORS.primary,
    fontSize: 11,
    ...FONTS.bold,
    letterSpacing: 2,
  },
  heroTitle: {
    color: COLORS.white,
    fontSize: 42,
    ...FONTS.extraBold,
    letterSpacing: -0.5,
    lineHeight: 48,
  },
  heroAccent: {
    color: COLORS.primary,
    fontSize: 42,
    ...FONTS.extraBold,
    letterSpacing: -0.5,
    marginBottom: 14,
  },
  heroSubtitle: {
    color: COLORS.silver,
    fontSize: SIZES.body,
    ...FONTS.regular,
    lineHeight: 24,
    marginBottom: 28,
  },
  heroButtons: {
    gap: 12,
    marginBottom: 32,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: SIZES.borderRadius,
    ...SHADOWS.gold,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: SIZES.body,
    ...FONTS.bold,
  },
  outlineButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: SIZES.borderRadius,
    borderWidth: 1.5,
    borderColor: 'rgba(201,168,76,0.4)',
    backgroundColor: 'rgba(201,168,76,0.06)',
  },
  outlineButtonText: {
    color: COLORS.primary,
    fontSize: SIZES.body,
    ...FONTS.bold,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: SIZES.borderRadius,
    padding: SIZES.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    color: COLORS.primary,
    fontSize: SIZES.h3,
    ...FONTS.bold,
  },
  statLabel: {
    color: COLORS.lightGray,
    fontSize: SIZES.small,
    ...FONTS.regular,
    marginTop: 4,
  },

  /* ──── Section Headers ──── */
  section: {
    marginTop: 44,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.screenPadding,
    marginBottom: 20,
  },
  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sectionAccentBar: {
    width: 4,
    height: 36,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
  },
  sectionTitle: {
    color: COLORS.white,
    fontSize: SIZES.h3,
    ...FONTS.bold,
  },
  sectionSubtitle: {
    color: COLORS.lightGray,
    fontSize: SIZES.small,
    ...FONTS.regular,
    marginTop: 2,
  },
  sectionAction: {
    color: COLORS.primary,
    fontSize: SIZES.caption,
    ...FONTS.semiBold,
  },

  /* ──── Services ──── */
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SIZES.screenPadding,
    gap: 12,
  },
  serviceCard: {
    width: (width - SIZES.screenPadding * 2 - 12) / 2,
    backgroundColor: COLORS.darkGray,
    borderRadius: SIZES.borderRadius,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  serviceCardGlow: {
    position: 'absolute',
    top: 0,
    left: 16,
    right: 16,
    height: 2,
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    opacity: 0.6,
  },
  serviceIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(201,168,76,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  serviceTitle: {
    color: COLORS.white,
    fontSize: SIZES.caption,
    ...FONTS.bold,
    marginBottom: 4,
  },
  serviceSubtitle: {
    color: COLORS.lightGray,
    fontSize: SIZES.small,
    ...FONTS.regular,
    lineHeight: 17,
  },

  /* ──── Popular Types ──── */
  typeCard: {
    width: 200,
    height: 260,
    marginRight: 14,
    borderRadius: SIZES.borderRadius,
    overflow: 'hidden',
    ...SHADOWS.medium,
  },
  typeOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    padding: SIZES.md,
  },
  typeInfo: {
    marginBottom: 8,
  },
  typeTitle: {
    color: COLORS.white,
    fontSize: SIZES.h4,
    ...FONTS.bold,
  },
  typeSubtitle: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: SIZES.small,
    ...FONTS.regular,
    marginTop: 2,
  },
  typePricePill: {
    backgroundColor: 'rgba(201,168,76,0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(201,168,76,0.3)',
  },
  typePriceText: {
    color: COLORS.primary,
    fontSize: SIZES.small,
    ...FONTS.semiBold,
  },

  /* ──── Advantages ──── */
  advantagesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SIZES.screenPadding,
    gap: 12,
  },
  advCard: {
    width: (width - SIZES.screenPadding * 2 - 24) / 3,
    alignItems: 'center',
    padding: 10,
  },
  advIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(201,168,76,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(201,168,76,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  advTitle: {
    color: COLORS.white,
    fontSize: 11,
    ...FONTS.semiBold,
    textAlign: 'center',
    marginBottom: 4,
  },
  advDesc: {
    color: COLORS.lightGray,
    fontSize: 10,
    ...FONTS.regular,
    textAlign: 'center',
  },

  /* ──── Reviews ──── */
  reviewCard: {
    width: 300,
    backgroundColor: COLORS.darkGray,
    borderRadius: SIZES.borderRadius,
    padding: 20,
    marginRight: 14,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    ...SHADOWS.small,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 12,
  },
  reviewAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(201,168,76,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(201,168,76,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewAvatarText: {
    color: COLORS.primary,
    fontSize: SIZES.h4,
    ...FONTS.bold,
  },
  reviewName: {
    color: COLORS.white,
    fontSize: SIZES.caption,
    ...FONTS.semiBold,
  },
  reviewStars: {
    flexDirection: 'row',
    gap: 2,
    marginTop: 3,
  },
  reviewDate: {
    color: COLORS.lightGray,
    fontSize: SIZES.small,
    ...FONTS.regular,
  },
  reviewText: {
    color: COLORS.silver,
    fontSize: SIZES.caption,
    ...FONTS.regular,
    lineHeight: 21,
  },

  /* ──── CTA ──── */
  ctaSection: {
    marginTop: 44,
    paddingHorizontal: SIZES.screenPadding,
  },
  ctaGradient: {
    borderRadius: SIZES.borderRadiusLg,
    padding: 28,
    alignItems: 'center',
    ...SHADOWS.gold,
  },
  ctaIconWrap: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  ctaTitle: {
    color: COLORS.white,
    fontSize: SIZES.h2,
    ...FONTS.bold,
    textAlign: 'center',
  },
  ctaSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: SIZES.caption,
    ...FONTS.regular,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.white,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: SIZES.borderRadiusLg,
    marginTop: 22,
  },
  ctaButtonText: {
    color: COLORS.primary,
    fontSize: SIZES.body,
    ...FONTS.bold,
  },
});
