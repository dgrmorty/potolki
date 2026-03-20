import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONTS, SIZES, SHADOWS } from '../constants/theme';
import { CEILING_TYPES, ROOM_TYPES } from '../constants/data';
import { useFadeIn } from '../hooks/useAnimations';

const { width } = Dimensions.get('window');

const EXTRAS = [
  { id: 'led', label: 'LED-подсветка', price: 15, icon: 'flash-outline' },
  { id: 'spots', label: 'Точечные светильники', price: 12, icon: 'sunny-outline' },
  { id: 'pipe', label: 'Обвод трубы', price: 8, icon: 'git-branch-outline' },
  { id: 'corner', label: 'Доп. угол (>4)', price: 5, icon: 'triangle-outline' },
];

export default function CalculatorScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const fadeIn = useFadeIn(0, 500);

  const [selectedType, setSelectedType] = useState('2');
  const [selectedRoom, setSelectedRoom] = useState('living');
  const [length, setLength] = useState('');
  const [widthVal, setWidthVal] = useState('');
  const [selectedExtras, setSelectedExtras] = useState([]);

  const toggleExtra = (id) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const calculation = useMemo(() => {
    const l = parseFloat(length) || 0;
    const w = parseFloat(widthVal) || 0;
    const area = l * w;
    if (area === 0) return null;

    const ceiling = CEILING_TYPES.find((c) => c.id === selectedType);
    const baseCost = area * (ceiling?.priceFrom || 25);
    const extrasCost = selectedExtras.reduce((sum, id) => {
      const extra = EXTRAS.find((e) => e.id === id);
      return sum + (extra?.price || 0) * area;
    }, 0);
    const total = baseCost + extrasCost;

    return {
      area: area.toFixed(1),
      perimeter: ((l + w) * 2).toFixed(1),
      baseCost: baseCost.toFixed(0),
      extrasCost: extrasCost.toFixed(0),
      total: total.toFixed(0),
    };
  }, [length, widthVal, selectedType, selectedExtras]);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.accentLight, COLORS.dark]}
        style={[styles.header, { paddingTop: insets.top + 10 }]}
      >
        <Text style={styles.headerTitle}>Калькулятор</Text>
        <Text style={styles.headerSubtitle}>Рассчитайте стоимость потолка онлайн</Text>
      </LinearGradient>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        style={fadeIn}
      >
        {/* --- Ceiling type selector --- */}
        <Text style={styles.sectionTitle}>Тип потолка</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.typesRow}
        >
          {CEILING_TYPES.map((type) => {
            const active = selectedType === type.id;
            return (
              <TouchableOpacity
                key={type.id}
                style={[styles.typeChip, active && styles.typeChipActive]}
                onPress={() => setSelectedType(type.id)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={type.icon}
                  size={18}
                  color={active ? COLORS.primary : COLORS.lightGray}
                />
                <Text style={[styles.typeChipText, active && styles.typeChipTextActive]}>
                  {type.title}
                </Text>
                <Text style={[styles.typeChipPrice, active && styles.typeChipPriceActive]}>
                  от {type.priceFrom} BYN
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* --- Room type --- */}
        <Text style={styles.sectionTitle}>Тип помещения</Text>
        <View style={styles.roomGrid}>
          {ROOM_TYPES.map((room) => {
            const active = selectedRoom === room.id;
            return (
              <TouchableOpacity
                key={room.id}
                style={[styles.roomChip, active && styles.roomChipActive]}
                onPress={() => setSelectedRoom(room.id)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={room.icon}
                  size={20}
                  color={active ? COLORS.primary : COLORS.lightGray}
                />
                <Text style={[styles.roomChipText, active && styles.roomChipTextActive]}>
                  {room.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* --- Dimensions --- */}
        <Text style={styles.sectionTitle}>Размеры помещения</Text>
        <View style={styles.inputRow}>
          <View style={styles.inputWrap}>
            <Text style={styles.inputLabel}>Длина (м)</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="resize-outline" size={18} color={COLORS.lightGray} />
              <TextInput
                style={styles.input}
                placeholder="0.0"
                placeholderTextColor={COLORS.gray}
                keyboardType="decimal-pad"
                value={length}
                onChangeText={setLength}
              />
            </View>
          </View>
          <View style={styles.inputWrap}>
            <Text style={styles.inputLabel}>Ширина (м)</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="resize-outline" size={18} color={COLORS.lightGray} />
              <TextInput
                style={styles.input}
                placeholder="0.0"
                placeholderTextColor={COLORS.gray}
                keyboardType="decimal-pad"
                value={widthVal}
                onChangeText={setWidthVal}
              />
            </View>
          </View>
        </View>

        {/* --- Extras --- */}
        <Text style={styles.sectionTitle}>Дополнительные опции</Text>
        <View style={styles.extrasGrid}>
          {EXTRAS.map((extra) => {
            const active = selectedExtras.includes(extra.id);
            return (
              <TouchableOpacity
                key={extra.id}
                style={[styles.extraCard, active && styles.extraCardActive]}
                onPress={() => toggleExtra(extra.id)}
                activeOpacity={0.7}
              >
                <View style={[styles.extraIconWrap, active && styles.extraIconWrapActive]}>
                  <Ionicons
                    name={extra.icon}
                    size={20}
                    color={active ? COLORS.primary : COLORS.lightGray}
                  />
                </View>
                <Text style={[styles.extraLabel, active && styles.extraLabelActive]}>
                  {extra.label}
                </Text>
                <Text style={styles.extraPrice}>+{extra.price} BYN/м²</Text>
                {active && (
                  <View style={styles.checkMark}>
                    <Ionicons name="checkmark" size={14} color={COLORS.white} />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* --- Result --- */}
        {calculation && (
          <View style={styles.resultCard}>
            <LinearGradient
              colors={[COLORS.gradientStart, COLORS.gradientEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.resultGradient}
            >
              <View style={styles.resultHeader}>
                <Ionicons name="receipt-outline" size={24} color={COLORS.white} />
                <Text style={styles.resultTitle}>Расчёт стоимости</Text>
              </View>

              <View style={styles.resultRows}>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Площадь</Text>
                  <Text style={styles.resultValue}>{calculation.area} м²</Text>
                </View>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Периметр</Text>
                  <Text style={styles.resultValue}>{calculation.perimeter} м</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Потолок</Text>
                  <Text style={styles.resultValue}>{calculation.baseCost} BYN</Text>
                </View>
                {parseFloat(calculation.extrasCost) > 0 && (
                  <View style={styles.resultRow}>
                    <Text style={styles.resultLabel}>Доп. опции</Text>
                    <Text style={styles.resultValue}>{calculation.extrasCost} BYN</Text>
                  </View>
                )}
                <View style={styles.divider} />
                <View style={styles.resultRow}>
                  <Text style={styles.totalLabel}>Итого</Text>
                  <Text style={styles.totalValue}>~{calculation.total} BYN</Text>
                </View>
              </View>

              <Text style={styles.resultNote}>
                * Точная стоимость определяется после замера
              </Text>
            </LinearGradient>

            <TouchableOpacity
              style={styles.orderButton}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('Order')}
            >
              <LinearGradient
                colors={[COLORS.primary, COLORS.primaryDark]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.orderButtonGradient}
              >
                <Ionicons name="cart-outline" size={20} color={COLORS.white} />
                <Text style={styles.orderButtonText}>Заказать</Text>
                <Ionicons name="arrow-forward" size={18} color={COLORS.white} />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}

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
    paddingTop: SIZES.md,
  },
  sectionTitle: {
    color: COLORS.white,
    fontSize: SIZES.h4,
    ...FONTS.semiBold,
    paddingHorizontal: SIZES.screenPadding,
    marginTop: 24,
    marginBottom: 12,
  },

  typesRow: {
    paddingHorizontal: SIZES.screenPadding,
    gap: 10,
  },
  typeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.darkGray,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: SIZES.borderRadius,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  typeChipActive: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(201,168,76,0.08)',
  },
  typeChipText: {
    color: COLORS.lightGray,
    fontSize: SIZES.caption,
    ...FONTS.medium,
  },
  typeChipTextActive: {
    color: COLORS.white,
  },
  typeChipPrice: {
    color: COLORS.gray,
    fontSize: SIZES.small,
    ...FONTS.regular,
  },
  typeChipPriceActive: {
    color: COLORS.primary,
  },

  roomGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SIZES.screenPadding,
    gap: 10,
  },
  roomChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.darkGray,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  roomChipActive: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(201,168,76,0.08)',
  },
  roomChipText: {
    color: COLORS.lightGray,
    fontSize: SIZES.caption,
    ...FONTS.medium,
  },
  roomChipTextActive: {
    color: COLORS.white,
  },

  inputRow: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.screenPadding,
    gap: 12,
  },
  inputWrap: {
    flex: 1,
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
    fontSize: SIZES.h4,
    ...FONTS.semiBold,
    paddingVertical: 16,
  },

  extrasGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SIZES.screenPadding,
    gap: 10,
  },
  extraCard: {
    width: (width - SIZES.screenPadding * 2 - 10) / 2,
    backgroundColor: COLORS.darkGray,
    borderRadius: SIZES.borderRadius,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    position: 'relative',
  },
  extraCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(201,168,76,0.06)',
  },
  extraIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(138,138,158,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  extraIconWrapActive: {
    backgroundColor: 'rgba(201,168,76,0.12)',
  },
  extraLabel: {
    color: COLORS.silver,
    fontSize: SIZES.caption,
    ...FONTS.medium,
    marginBottom: 4,
  },
  extraLabelActive: {
    color: COLORS.white,
  },
  extraPrice: {
    color: COLORS.primary,
    fontSize: SIZES.small,
    ...FONTS.semiBold,
  },
  checkMark: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  resultCard: {
    marginTop: 28,
    marginHorizontal: SIZES.screenPadding,
    borderRadius: SIZES.borderRadiusLg,
    overflow: 'hidden',
    ...SHADOWS.gold,
  },
  resultGradient: {
    padding: 24,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  resultTitle: {
    color: COLORS.white,
    fontSize: SIZES.h4,
    ...FONTS.bold,
  },
  resultRows: {
    gap: 12,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: SIZES.caption,
    ...FONTS.regular,
  },
  resultValue: {
    color: COLORS.white,
    fontSize: SIZES.caption,
    ...FONTS.semiBold,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  totalLabel: {
    color: COLORS.white,
    fontSize: SIZES.h4,
    ...FONTS.bold,
  },
  totalValue: {
    color: COLORS.white,
    fontSize: SIZES.h3,
    ...FONTS.bold,
  },
  resultNote: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: SIZES.small,
    ...FONTS.regular,
    marginTop: 16,
    textAlign: 'center',
  },
  orderButton: {
    backgroundColor: COLORS.darkGray,
  },
  orderButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 18,
  },
  orderButtonText: {
    color: COLORS.white,
    fontSize: SIZES.body,
    ...FONTS.bold,
  },
});
