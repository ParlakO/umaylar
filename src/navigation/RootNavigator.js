// W3 (Routing) & W4 (React Navigation) - Rol bazlı Stack ve Bottom Tab navigasyonu
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { ROLES } from '../constants/options';
import { useAuth } from '../context/AuthContext';

import LoginScreen from '../screens/auth/LoginScreen';
import ProfileScreen from '../screens/common/ProfileScreen';
import PlaceholderScreen from '../screens/common/PlaceholderScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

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
        component={PlaceholderScreen}
        initialParams={{ label: 'Gönüllü Hayal Akışı (Faz 2)' }}
      />
      <Tab.Screen
        name="Desteklerim"
        component={PlaceholderScreen}
        initialParams={{ label: 'Üstlendiğim Destekler (Faz 2)' }}
      />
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
      <Tab.Screen
        name="Kurum Hayalleri"
        component={PlaceholderScreen}
        initialParams={{ label: 'Kurum Hayalleri Yönetimi (Faz 2)' }}
      />
      <Tab.Screen
        name="Hayal Ekle"
        component={PlaceholderScreen}
        initialParams={{ label: 'Yeni Hayal Ekleme Formu (Faz 2)' }}
      />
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
      <Tab.Screen
        name="Moderasyon"
        component={PlaceholderScreen}
        initialParams={{ label: 'Admin Onay ve İstatistik Paneli (Faz 2)' }}
      />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  const { user } = useAuth();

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
