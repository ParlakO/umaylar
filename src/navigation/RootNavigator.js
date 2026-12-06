// W3 (Routing) & W4 (React Navigation) & W7 (Session/DB Loading) - Rol bazlı navigasyon
import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { ROLES } from '../constants/options';
import { useAuth } from '../context/AuthContext';
import { useWishes } from '../context/WishContext';

import LoginScreen from '../screens/auth/LoginScreen';
import ProfileScreen from '../screens/common/ProfileScreen';
import VolunteerFeedScreen from '../screens/volunteer/VolunteerFeedScreen';
import WishDetailScreen from '../screens/volunteer/WishDetailScreen';
import MySupportsScreen from '../screens/volunteer/MySupportsScreen';
import OfficerWishesScreen from '../screens/officer/OfficerWishesScreen';
import AddWishScreen from '../screens/officer/AddWishScreen';
import AdminModerationScreen from '../screens/admin/AdminModerationScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function VolunteerFeedStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.surface },
        headerTintColor: COLORS.text,
      }}
    >
      <Stack.Screen
        name="VolunteerFeed"
        component={VolunteerFeedScreen}
        options={{ title: 'Umaylar — Hayaller' }}
      />
      <Stack.Screen
        name="WishDetail"
        component={WishDetailScreen}
        options={{ title: 'Hayal Detayı' }}
      />
    </Stack.Navigator>
  );
}

function VolunteerTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: COLORS.surface },
        headerTintColor: COLORS.text,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Hayaller: 'sparkles-outline',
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
        options={{ headerShown: false }}
      />
      <Tab.Screen name="Desteklerim" component={MySupportsScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function OfficerTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: COLORS.surface },
        headerTintColor: COLORS.text,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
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
      <Tab.Screen name="Kurum Hayalleri" component={OfficerWishesScreen} />
      <Tab.Screen name="Hayal Ekle" component={AddWishScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function AdminTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: COLORS.surface },
        headerTintColor: COLORS.text,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Moderasyon: 'shield-checkmark-outline',
            Profil: 'person-outline',
          };
          return <Ionicons name={icons[route.name] || 'ellipse-outline'} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Moderasyon" component={AdminModerationScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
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
          <Stack.Screen name="VolunteerRoot" component={VolunteerTabs} />
        ) : user.role === ROLES.OFFICER ? (
          <Stack.Screen name="OfficerRoot" component={OfficerTabs} />
        ) : (
          <Stack.Screen name="AdminRoot" component={AdminTabs} />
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
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
});
