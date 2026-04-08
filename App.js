import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import StudyScreen from './screens/StudyScreen';
import TestScreen from './screens/TestScreen';
import StreakChallengeScreen from './screens/StreakChallengeScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const NAV_THEME = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#05030A',
    primary: '#FFC857',
    card: '#0D0A1A',
    text: '#FFFFFF',
    border: '#1F1B2E',
  },
};

export default function App() {
  return (
    <NavigationContainer theme={NAV_THEME}>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: true,
          tabBarActiveTintColor: '#FFC857',
          tabBarInactiveTintColor: '#F7F1FF',
          tabBarStyle: {
            backgroundColor: '#0D0A1A',
            borderTopColor: '#1F1B2E',
          },
          tabBarIcon: ({ color, size, focused }) => {
            let iconName = 'ellipse';

            if (route.name === 'Accueil') {
              iconName = focused ? 'flash' : 'flash-outline';
            } else if (route.name === 'Étudier') {
              iconName = focused ? 'book' : 'book-outline';
            } else if (route.name === 'Test') {
              iconName = focused ? 'help-circle' : 'help-circle-outline';
            } else if (route.name === 'Défi de série') {
              iconName = focused ? 'flame' : 'flame-outline';
            } else if (route.name === 'Profil') {
              iconName = focused ? 'person' : 'person-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Accueil" component={HomeScreen} />
        <Tab.Screen name="Étudier" component={StudyScreen} />
        <Tab.Screen name="Test" component={TestScreen} />
        <Tab.Screen name="Défi de série" component={StreakChallengeScreen} />
        <Tab.Screen name="Profil" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

