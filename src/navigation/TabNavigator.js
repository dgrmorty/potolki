import React from 'react';
import { StyleSheet, Platform, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../constants/theme';

import HomeScreen from '../screens/HomeScreen';
import CatalogScreen from '../screens/CatalogScreen';
import CalculatorScreen from '../screens/CalculatorScreen';
import GalleryScreen from '../screens/GalleryScreen';
import ContactsScreen from '../screens/ContactsScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray,
        tabBarLabelStyle: styles.tabLabel,
        tabBarHideOnKeyboard: true,
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            Home: focused ? 'home' : 'home-outline',
            Catalog: focused ? 'grid' : 'grid-outline',
            Calculator: focused ? 'calculator' : 'calculator-outline',
            Gallery: focused ? 'images' : 'images-outline',
            Contacts: focused ? 'call' : 'call-outline',
          };
          return (
            <View style={{ alignItems: 'center' }}>
              {focused && <View style={styles.activeBar} />}
              <Ionicons name={icons[route.name]} size={22} color={color} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Главная' }} />
      <Tab.Screen name="Catalog" component={CatalogScreen} options={{ tabBarLabel: 'Каталог' }} />
      <Tab.Screen name="Calculator" component={CalculatorScreen} options={{ tabBarLabel: 'Расчёт' }} />
      <Tab.Screen name="Gallery" component={GalleryScreen} options={{ tabBarLabel: 'Работы' }} />
      <Tab.Screen name="Contacts" component={ContactsScreen} options={{ tabBarLabel: 'Контакты' }} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.darkGray,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardBorder,
    height: Platform.OS === 'ios' ? 88 : 64,
    paddingTop: 6,
    paddingBottom: Platform.OS === 'ios' ? 28 : 8,
    position: 'absolute',
    elevation: 0,
  },
  tabLabel: {
    fontSize: 10,
    ...FONTS.medium,
    marginTop: 2,
  },
  activeBar: {
    position: 'absolute',
    top: -10,
    width: 20,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
  },
});
