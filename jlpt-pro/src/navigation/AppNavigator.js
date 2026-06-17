import React from 'react';
import { Text, View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '../context/AuthContext';

// Auth screens
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

// Main screens
import HomeScreen from '../screens/HomeScreen';
import TestModeScreen from '../screens/TestModeScreen';
import LevelSelectScreen from '../screens/LevelSelectScreen';
import StartScreen from '../screens/StartScreen';
import GameScreen from '../screens/GameScreen';
import EndScreen from '../screens/EndScreen';
import BattleStartScreen from '../screens/BattleStartScreen';
import BattleGameScreen from '../screens/BattleGameScreen';
import BattleEndScreen from '../screens/BattleEndScreen';
import ReviewScreen from '../screens/ReviewScreen';
import ReviewSelectScreen from '../screens/ReviewSelectScreen';
import LearningScreen from '../screens/LearningScreen';
import ScoreScreen from '../screens/ScoreScreen';
import SettingsScreen from '../screens/SettingsScreen';
import AccountScreen from '../screens/AccountScreen';
import LanguageScreen from '../screens/LanguageScreen';
import NotificationScreen from '../screens/NotificationScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const SO = { headerShown: false };

// ── 認証ナビゲーター ────────────────────────
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ ...SO, animation: 'fade' }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ animation: 'slide_from_right' }} />
    </Stack.Navigator>
  );
}

// ── メインナビゲーター ──────────────────────
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={SO}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="TestMode" component={TestModeScreen} />
      <Stack.Screen name="LevelSelect" component={LevelSelectScreen} />
      <Stack.Screen name="Start" component={StartScreen} />
      <Stack.Screen name="Game" component={GameScreen} />
      <Stack.Screen name="End" component={EndScreen} />
      <Stack.Screen name="BattleStart" component={BattleStartScreen} />
      <Stack.Screen name="BattleGame" component={BattleGameScreen} />
      <Stack.Screen name="BattleEnd" component={BattleEndScreen} />
      <Stack.Screen name="Review" component={ReviewScreen} />
      <Stack.Screen name="ReviewSelect" component={ReviewSelectScreen} />
      <Stack.Screen name="Learning" component={LearningScreen} />
    </Stack.Navigator>
  );
}

function ScoreStack() {
  return (
    <Stack.Navigator screenOptions={SO}>
      <Stack.Screen name="ScoreMain" component={ScoreScreen} />
    </Stack.Navigator>
  );
}

function SettingsStack() {
  return (
    <Stack.Navigator screenOptions={SO}>
      <Stack.Screen name="SettingsMain" component={SettingsScreen} />
      <Stack.Screen name="Account" component={AccountScreen} />
      <Stack.Screen name="Language" component={LanguageScreen} />
      <Stack.Screen name="Notification" component={NotificationScreen} />
    </Stack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E8ECF2',
          height: 83,
          paddingTop: 8,
          paddingBottom: 20,
        },
        tabBarActiveTintColor: '#4F46E5',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{
          tabBarLabel: 'ホーム',
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>🏠</Text>,
        }}
      />
      <Tab.Screen
        name="ScoreTab"
        component={ScoreStack}
        options={{
          tabBarLabel: 'スコア',
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>📊</Text>,
        }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsStack}
        options={{
          tabBarLabel: '設定',
          tabBarIcon: () => <Text style={{ fontSize: 22 }}>⚙️</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

// ── ルートナビゲーター ─────────────────────
export default function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#4F46E5' }}>
        <Text style={{ fontSize: 40, marginBottom: 20 }}>🎌</Text>
        <ActivityIndicator color="white" size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}
