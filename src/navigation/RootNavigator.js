// W3 (Routing) & W4 (React Navigation) & W7 (Session/DB Loading) - Rol bazlı navigasyon
import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../constants/theme';
import { ROLES } from '../constants/options';
import { useAuth } from '../context/AuthContext';
import { useWishes } from '../context/WishContext';
import { useLanguage } from '../context/LanguageContext';
import WebContainer from '../components/WebContainer';

import LoginScreen from '../screens/auth/LoginScreen';
import ProfileScreen from '../screens/common/ProfileScreen';
import VolunteerFeedScreen from '../screens/volunteer/VolunteerFeedScreen';
import WishDetailScreen from '../screens/volunteer/WishDetailScreen';
import WishMapScreen from '../screens/volunteer/WishMapScreen';
import MySupportsScreen from '../screens/volunteer/MySupportsScreen';
import OfficerWishesScreen from '../screens/officer/OfficerWishesScreen';
import AddWishScreen from '../screens/officer/AddWishScreen';
import AdminModerationScreen from '../screens/admin/AdminModerationScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function VolunteerFeedStack() {
  const { t } = useLanguage();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.surface },
        headerTintColor: COLORS.text,
        headerTitleStyle: { fontFamily: FONTS.bold, fontSize: 17 },
      }}
    >
      <Stack.Screen
        name="VolunteerFeed"
        component={VolunteerFeedScreen}
        options={{ title: t('feedHeader') }}
      />
      <Stack.Screen
        name="WishDetail"
        component={WishDetailScreen}
        options={{ title: t('detailHeader') }}
      />
    </Stack.Navigator>
  );
}

function VolunteerTabs() {
  const { t } = useLanguage();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: COLORS.surface },
        headerTintColor: COLORS.text,
        headerTitleStyle: { fontFamily: FONTS.bold, fontSize: 17 },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarLabelStyle: { fontFamily: FONTS.semiBold, fontSize: 11 },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Hayaller: 'sparkles-outline',
            Harita: 'map-outline',
            Desteklerim: 'heart-outline',
            Profil: 'person-outline',
          };
          return <Ionicons name={icons[route.name] || 'ellipse-outline'} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Hayaller"
        component={VolunteerFeedStack}
        options={{ headerShown: false, tabBarLabel: t('tabWishes') }}
      />
      <Tab.Screen
        name="Harita"
        component={WishMapScreen}
        options={{ title: t('mapHeader'), tabBarLabel: t('tabMap') }}
      />
      <Tab.Screen
        name="Desteklerim"
        component={MySupportsScreen}
        options={{ title: t('tabSupports'), tabBarLabel: t('tabSupports') }}
      />
      <Tab.Screen
        name="Profil"
        component={ProfileScreen}
        options={{ title: t('tabProfile'), tabBarLabel: t('tabProfile') }}
      />
    </Tab.Navigator>
  );
}

function OfficerTabs() {
  const { t } = useLanguage();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: COLORS.surface },
        headerTintColor: COLORS.text,
        headerTitleStyle: { fontFamily: FONTS.bold, fontSize: 17 },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarLabelStyle: { fontFamily: FONTS.semiBold, fontSize: 11 },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            'Kurum Hayalleri': 'list-outline',
            'Hayal Ekle': 'add-circle-outline',
            Profil: 'person-outline',
          };
          return <Ionicons name={icons[route.name] || 'ellipse-outline'} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Kurum Hayalleri"
        component={OfficerWishesScreen}
        options={{ title: t('tabOfficerWishes'), tabBarLabel: t('tabOfficerWishes') }}
      />
      <Tab.Screen
        name="Hayal Ekle"
        component={AddWishScreen}
        options={{ title: t('tabAddWish'), tabBarLabel: t('tabAddWish') }}
      />
      <Tab.Screen
        name="Profil"
        component={ProfileScreen}
        options={{ title: t('tabProfile'), tabBarLabel: t('tabProfile') }}
      />
    </Tab.Navigator>
  );
}

function AdminTabs() {
  const { t } = useLanguage();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: COLORS.surface },
        headerTintColor: COLORS.text,
        headerTitleStyle: { fontFamily: FONTS.bold, fontSize: 17 },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarLabelStyle: { fontFamily: FONTS.semiBold, fontSize: 11 },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Moderasyon: 'shield-checkmark-outline',
            Profil: 'person-outline',
          };
          return <Ionicons name={icons[route.name] || 'ellipse-outline'} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Moderasyon"
        component={AdminModerationScreen}
        options={{ title: t('tabModeration'), tabBarLabel: t('tabModeration') }}
      />
      <Tab.Screen
        name="Profil"
        component={ProfileScreen}
        options={{ title: t('tabProfile'), tabBarLabel: t('tabProfile') }}
      />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  const { user, authLoading } = useAuth();
  const { dbReady } = useWishes();

  if (authLoading || !dbReady) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.splashText}>Umaylar hazırlanıyor...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : user.role === ROLES.VOLUNTEER ? (
          <Stack.Screen name="VolunteerRoot">
            {() => (
              <WebContainer>
                <VolunteerTabs />
              </WebContainer>
            )}
          </Stack.Screen>
        ) : user.role === ROLES.OFFICER ? (
          <Stack.Screen name="OfficerRoot">
            {() => (
              <WebContainer>
                <OfficerTabs />
              </WebContainer>
            )}
          </Stack.Screen>
        ) : (
          <Stack.Screen name="AdminRoot">
            {() => (
              <WebContainer>
                <AdminTabs />
              </WebContainer>
            )}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  splashText: {
    fontSize: 15,
    fontFamily: FONTS.semiBold,
    color: COLORS.textSecondary,
  },
});
