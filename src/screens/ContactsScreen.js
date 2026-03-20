import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONTS, SIZES, SHADOWS } from '../constants/theme';
import { useFadeIn, useStaggeredFadeIn } from '../hooks/useAnimations';

const CONTACT_INFO = [
  {
    id: '1',
    icon: 'call-outline',
    title: 'Телефон',
    value: '+375 (29) 123-45-67',
    action: 'tel:+375291234567',
    color: '#4CAF50',
  },
  {
    id: '2',
    icon: 'logo-whatsapp',
    title: 'WhatsApp',
    value: '+375 (29) 123-45-67',
    action: 'https://wa.me/375291234567',
    color: '#25D366',
  },
  {
    id: '3',
    icon: 'paper-plane-outline',
    title: 'Telegram',
    value: '@potolki_minsk',
    action: 'https://t.me/potolki_minsk',
    color: '#0088CC',
  },
  {
    id: '4',
    icon: 'mail-outline',
    title: 'Email',
    value: 'info@potolki-minsk.by',
    action: 'mailto:info@potolki-minsk.by',
    color: '#FF5722',
  },
];

const WORK_HOURS = [
  { day: 'Пн – Пт', hours: '09:00 – 20:00' },
  { day: 'Суббота', hours: '10:00 – 18:00' },
  { day: 'Воскресенье', hours: '10:00 – 16:00' },
];

export default function ContactsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const headerFade = useFadeIn(0, 500);
  const contactAnims = useStaggeredFadeIn(CONTACT_INFO.length, 150, 100);

  const handleContact = (action) => {
    Linking.openURL(action).catch(() => {});
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.accentLight, COLORS.dark]}
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <Text style={styles.headerTitle}>Контакты</Text>
        <Text style={styles.headerSubtitle}>Свяжитесь с нами любым удобным способом</Text>
      </LinearGradient>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        style={headerFade}
      >
        {/* --- Contact cards --- */}
        {CONTACT_INFO.map((contact, index) => (
          <Animated.View key={contact.id} style={contactAnims[index]}>
            <TouchableOpacity
              style={styles.contactCard}
              activeOpacity={0.85}
              onPress={() => handleContact(contact.action)}
            >
              <View style={[styles.contactIcon, { backgroundColor: `${contact.color}15` }]}>
                <Ionicons name={contact.icon} size={24} color={contact.color} />
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactTitle}>{contact.title}</Text>
                <Text style={styles.contactValue}>{contact.value}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />
            </TouchableOpacity>
          </Animated.View>
        ))}

        {/* --- Work hours --- */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionAccent} />
            <Text style={styles.sectionTitle}>Время работы</Text>
          </View>
          <View style={styles.hoursCard}>
            {WORK_HOURS.map((item, index) => (
              <View
                key={index}
                style={[styles.hoursRow, index < WORK_HOURS.length - 1 && styles.hoursRowBorder]}
              >
                <Text style={styles.hoursDay}>{item.day}</Text>
                <Text style={styles.hoursTime}>{item.hours}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* --- Address --- */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionAccent} />
            <Text style={styles.sectionTitle}>Наш адрес</Text>
          </View>
          <View style={styles.addressCard}>
            <View style={styles.addressIconWrap}>
              <Ionicons name="location" size={28} color={COLORS.primary} />
            </View>
            <Text style={styles.addressText}>
              г. Минск, ул. Притыцкого, 62{'\n'}(офис 412)
            </Text>
            <Text style={styles.addressNote}>
              Станция метро «Пушкинская»,{'\n'}5 минут пешком
            </Text>
          </View>
        </View>

        {/* --- About --- */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionAccent} />
            <Text style={styles.sectionTitle}>О компании</Text>
          </View>
          <View style={styles.aboutCard}>
            <Text style={styles.aboutText}>
              «ПотолкиМинск» — ведущая компания по установке натяжных потолков
              в Минске и Минской области. Мы работаем с 2018 года и уже реализовали
              более 2000 проектов. Используем только сертифицированные материалы
              европейских производителей.
            </Text>
            <View style={styles.aboutStats}>
              {[
                { icon: 'trophy-outline', value: '7+ лет', label: 'на рынке' },
                { icon: 'people-outline', value: '2000+', label: 'клиентов' },
                { icon: 'star-outline', value: '4.9', label: 'рейтинг' },
              ].map((stat, i) => (
                <View key={i} style={styles.aboutStat}>
                  <Ionicons name={stat.icon} size={24} color={COLORS.primary} />
                  <Text style={styles.aboutStatValue}>{stat.value}</Text>
                  <Text style={styles.aboutStatLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* --- CTA --- */}
        <View style={styles.ctaSection}>
          <LinearGradient
            colors={[COLORS.gradientStart, COLORS.gradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.ctaGradient}
          >
            <Ionicons name="diamond-outline" size={32} color={COLORS.white} />
            <Text style={styles.ctaTitle}>Закажите бесплатный замер</Text>
            <Text style={styles.ctaText}>
              Мастер приедет в удобное для вас{'\n'}время и рассчитает точную стоимость
            </Text>
            <TouchableOpacity
              style={styles.ctaButton}
              onPress={() => navigation.navigate('Order')}
              activeOpacity={0.8}
            >
              <Text style={styles.ctaButtonText}>Оставить заявку</Text>
              <Ionicons name="arrow-forward" size={18} color={COLORS.primary} />
            </TouchableOpacity>
          </LinearGradient>
        </View>

        <View style={{ height: 100 }} />
      </Animated.ScrollView>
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

  content: {
    paddingHorizontal: SIZES.screenPadding,
    paddingTop: SIZES.md,
  },

  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.darkGray,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.md,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  contactIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    color: COLORS.lightGray,
    fontSize: SIZES.small,
    ...FONTS.regular,
  },
  contactValue: {
    color: COLORS.white,
    fontSize: SIZES.body,
    ...FONTS.semiBold,
    marginTop: 2,
  },

  section: {
    marginTop: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionAccent: {
    width: 3,
    height: 20,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
    marginRight: 10,
  },
  sectionTitle: {
    color: COLORS.white,
    fontSize: SIZES.h4,
    ...FONTS.bold,
  },

  hoursCard: {
    backgroundColor: COLORS.darkGray,
    borderRadius: SIZES.borderRadius,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: SIZES.md,
  },
  hoursRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
  },
  hoursDay: {
    color: COLORS.silver,
    fontSize: SIZES.body,
    ...FONTS.medium,
  },
  hoursTime: {
    color: COLORS.primary,
    fontSize: SIZES.body,
    ...FONTS.semiBold,
  },

  addressCard: {
    backgroundColor: COLORS.darkGray,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  addressIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(201,168,76,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  addressText: {
    color: COLORS.white,
    fontSize: SIZES.body,
    ...FONTS.semiBold,
    textAlign: 'center',
    lineHeight: 24,
  },
  addressNote: {
    color: COLORS.lightGray,
    fontSize: SIZES.caption,
    ...FONTS.regular,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
  },

  aboutCard: {
    backgroundColor: COLORS.darkGray,
    borderRadius: SIZES.borderRadius,
    padding: SIZES.lg,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  aboutText: {
    color: COLORS.silver,
    fontSize: SIZES.caption,
    ...FONTS.regular,
    lineHeight: 22,
  },
  aboutStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardBorder,
  },
  aboutStat: {
    alignItems: 'center',
  },
  aboutStatValue: {
    color: COLORS.white,
    fontSize: SIZES.h4,
    ...FONTS.bold,
    marginTop: 8,
  },
  aboutStatLabel: {
    color: COLORS.lightGray,
    fontSize: SIZES.small,
    ...FONTS.regular,
    marginTop: 2,
  },

  ctaSection: {
    marginTop: 28,
  },
  ctaGradient: {
    borderRadius: SIZES.borderRadiusLg,
    padding: 28,
    alignItems: 'center',
  },
  ctaTitle: {
    color: COLORS.white,
    fontSize: SIZES.h3,
    ...FONTS.bold,
    textAlign: 'center',
    marginTop: 14,
  },
  ctaText: {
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
    marginTop: 20,
  },
  ctaButtonText: {
    color: COLORS.primary,
    fontSize: SIZES.body,
    ...FONTS.bold,
  },
});
