import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONTS, SIZES, SHADOWS } from '../constants/theme';
import { CEILING_TYPES } from '../constants/data';
import { useFadeIn, usePulse } from '../hooks/useAnimations';

const { width } = Dimensions.get('window');

const TIME_SLOTS = [
  { id: '1', label: '09:00 – 12:00', icon: 'sunny-outline' },
  { id: '2', label: '12:00 – 15:00', icon: 'partly-sunny-outline' },
  { id: '3', label: '15:00 – 18:00', icon: 'cloudy-outline' },
  { id: '4', label: '18:00 – 21:00', icon: 'moon-outline' },
];

function SuccessView({ name, onGoHome }) {
  const pulseScale = usePulse(0.97, 1.03);
  const fadeAnim = useFadeIn(200, 600);

  return (
    <View style={styles.successContainer}>
      <Animated.View style={[styles.successContent, fadeAnim]}>
        <Animated.View style={[styles.successIconWrap, { transform: [{ scale: pulseScale }] }]}>
          <LinearGradient
            colors={[COLORS.gradientStart, COLORS.gradientEnd]}
            style={styles.successIconGradient}
          >
            <Ionicons name="checkmark" size={48} color={COLORS.white} />
          </LinearGradient>
        </Animated.View>

        <Text style={styles.successTitle}>Заявка отправлена!</Text>
        <Text style={styles.successText}>
          Спасибо, {name}! Мы свяжемся с вами{'\n'}в ближайшее время для подтверждения{'\n'}замера.
        </Text>

        <View style={styles.successInfo}>
          <View style={styles.successInfoRow}>
            <Ionicons name="call-outline" size={18} color={COLORS.primary} />
            <Text style={styles.successInfoText}>Перезвоним в течение 15 минут</Text>
          </View>
          <View style={styles.successInfoRow}>
            <Ionicons name="calculator-outline" size={18} color={COLORS.primary} />
            <Text style={styles.successInfoText}>Замер бесплатный</Text>
          </View>
          <View style={styles.successInfoRow}>
            <Ionicons name="shield-checkmark-outline" size={18} color={COLORS.primary} />
            <Text style={styles.successInfoText}>Гарантия лучшей цены</Text>
          </View>
        </View>

        <TouchableOpacity onPress={onGoHome} activeOpacity={0.8} style={styles.homeButtonWrap}>
          <LinearGradient
            colors={[COLORS.gradientStart, COLORS.gradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.submitGradient}
          >
            <Ionicons name="home-outline" size={20} color={COLORS.white} />
            <Text style={styles.submitText}>На главную</Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

export default function OrderScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [selectedType, setSelectedType] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!name.trim() || !phone.trim()) {
      Alert.alert('Внимание', 'Пожалуйста, заполните имя и телефон');
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <View style={styles.container}>
        <SuccessView
          name={name}
          onGoHome={() => {
            setSubmitted(false);
            navigation.navigate('Home');
          }}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.accentLight, COLORS.dark]}
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <Text style={styles.headerTitle}>Заказать</Text>
        <Text style={styles.headerSubtitle}>Оставьте заявку на бесплатный замер</Text>
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.formSection}>
            <View style={styles.formSectionHeader}>
              <Ionicons name="person-outline" size={20} color={COLORS.primary} />
              <Text style={styles.formSectionTitle}>Контактные данные</Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Ваше имя *</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="person-outline" size={18} color={COLORS.lightGray} />
                <TextInput
                  style={styles.input}
                  placeholder="Введите имя"
                  placeholderTextColor={COLORS.gray}
                  value={name}
                  onChangeText={setName}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Телефон *</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="call-outline" size={18} color={COLORS.lightGray} />
                <TextInput
                  style={styles.input}
                  placeholder="+375 (__) ___-__-__"
                  placeholderTextColor={COLORS.gray}
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Адрес</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="location-outline" size={18} color={COLORS.lightGray} />
                <TextInput
                  style={styles.input}
                  placeholder="г. Минск, ул. ..."
                  placeholderTextColor={COLORS.gray}
                  value={address}
                  onChangeText={setAddress}
                />
              </View>
            </View>
          </View>

          <View style={styles.formSection}>
            <View style={styles.formSectionHeader}>
              <Ionicons name="layers-outline" size={20} color={COLORS.primary} />
              <Text style={styles.formSectionTitle}>Тип потолка</Text>
            </View>
            <View style={styles.chipGrid}>
              {CEILING_TYPES.slice(0, 4).map((type) => {
                const isSelected = selectedType === type.id;
                return (
                  <TouchableOpacity
                    key={type.id}
                    style={[styles.chip, isSelected && styles.chipActive]}
                    onPress={() => setSelectedType(type.id)}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name={type.icon}
                      size={20}
                      color={isSelected ? COLORS.primary : COLORS.lightGray}
                    />
                    <Text style={[styles.chipText, isSelected && styles.chipTextActive]}>
                      {type.title}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={styles.formSection}>
            <View style={styles.formSectionHeader}>
              <Ionicons name="time-outline" size={20} color={COLORS.primary} />
              <Text style={styles.formSectionTitle}>Удобное время для замера</Text>
            </View>
            <View style={styles.chipGrid}>
              {TIME_SLOTS.map((slot) => {
                const isSelected = selectedTime === slot.id;
                return (
                  <TouchableOpacity
                    key={slot.id}
                    style={[styles.chip, isSelected && styles.chipActive]}
                    onPress={() => setSelectedTime(slot.id)}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name={slot.icon}
                      size={20}
                      color={isSelected ? COLORS.primary : COLORS.lightGray}
                    />
                    <Text style={[styles.chipText, isSelected && styles.chipTextActive]}>
                      {slot.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={styles.formSection}>
            <View style={styles.formSectionHeader}>
              <Ionicons name="chatbubble-outline" size={20} color={COLORS.primary} />
              <Text style={styles.formSectionTitle}>Комментарий</Text>
            </View>
            <View style={[styles.inputContainer, styles.textArea]}>
              <TextInput
                style={[styles.input, styles.textAreaInput]}
                placeholder="Дополнительные пожелания..."
                placeholderTextColor={COLORS.gray}
                multiline
                numberOfLines={4}
                value={comment}
                onChangeText={setComment}
                textAlignVertical="top"
              />
            </View>
          </View>

          <View style={styles.submitSection}>
            <TouchableOpacity onPress={handleSubmit} activeOpacity={0.85}>
              <LinearGradient
                colors={[COLORS.gradientStart, COLORS.gradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.submitGradient, SHADOWS.gold]}
              >
                <Ionicons name="send-outline" size={18} color={COLORS.white} />
                <Text style={styles.submitText}>Отправить заявку</Text>
              </LinearGradient>
            </TouchableOpacity>
            <Text style={styles.privacyText}>
              Нажимая кнопку, вы соглашаетесь с{'\n'}политикой конфиденциальности
            </Text>
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>
      </KeyboardAvoidingView>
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
  formSection: {
    marginBottom: 28,
  },
  formSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  formSectionTitle: {
    color: COLORS.white,
    fontSize: SIZES.h4,
    ...FONTS.semiBold,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    color: COLORS.lightGray,
    fontSize: SIZES.small,
    ...FONTS.medium,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.darkGray,
    borderRadius: SIZES.borderRadius,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    gap: 10,
  },
  input: {
    flex: 1,
    color: COLORS.white,
    fontSize: SIZES.body,
    ...FONTS.regular,
    paddingVertical: 16,
  },
  textArea: {
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  textAreaInput: {
    minHeight: 80,
    paddingVertical: 4,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.darkGray,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  chipActive: {
    borderColor: COLORS.primary,
    backgroundColor: `${COLORS.primary}10`,
  },
  chipText: {
    color: COLORS.lightGray,
    fontSize: SIZES.caption,
    ...FONTS.medium,
  },
  chipTextActive: {
    color: COLORS.white,
  },
  submitSection: {
    alignItems: 'center',
    marginTop: 8,
  },
  submitGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    paddingHorizontal: 36,
    borderRadius: SIZES.borderRadiusLg,
    width: width - SIZES.screenPadding * 2,
  },
  submitText: {
    color: COLORS.white,
    fontSize: SIZES.body,
    ...FONTS.bold,
  },
  homeButtonWrap: {
    width: width - 80,
  },
  privacyText: {
    color: COLORS.gray,
    fontSize: SIZES.small,
    ...FONTS.regular,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 18,
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successContent: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  successIconWrap: {
    marginBottom: 24,
  },
  successIconGradient: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.gold,
  },
  successTitle: {
    color: COLORS.white,
    fontSize: SIZES.h1,
    ...FONTS.bold,
    textAlign: 'center',
    marginBottom: 12,
  },
  successText: {
    color: COLORS.silver,
    fontSize: SIZES.body,
    ...FONTS.regular,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 28,
  },
  successInfo: {
    gap: 14,
    marginBottom: 32,
  },
  successInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  successInfoText: {
    color: COLORS.silver,
    fontSize: SIZES.caption,
    ...FONTS.medium,
  },
});
