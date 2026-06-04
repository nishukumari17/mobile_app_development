import 'react-native-gesture-handler'; 
import React, { useContext } from "react";
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { PaperProvider, MD3LightTheme } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

import ProductProvider, { ProductContext } from "../store/ProductContext";
import StoreProvider from "../store";

import LandingPage from "../components/LandingPage";
import LoginScreen from "./login";
import SignupScreen from "./signup";
import HomePage from "./home";
import ProfilePage from "../components/ProfilePage";
import CartPage from "../components/CartPage";

// Minimalist Editorial Theme
const theme = {
  ...MD3LightTheme,
  roundness: 0, 
  colors: {
    ...MD3LightTheme.colors,
    primary: '#2D3436', 
    secondaryContainer: '#FF7F50',
    surfaceVariant: '#F9F9F9',
    background: '#FFFFFF',
  },
};

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  const { cartState } = useContext(ProductContext);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any;
          if (route.name === 'Home') iconName = focused ? 'compass' : 'compass-outline';
          else if (route.name === 'Cart') iconName = focused ? 'bag-handle' : 'bag-handle-outline';
          else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#FF7F50', // Coral active state
        tabBarInactiveTintColor: '#B2BEC3',
        tabBarStyle: { height: 65, paddingBottom: 12, paddingTop: 8, borderTopWidth: 0, elevation: 10 }
      })}
    >
      <Tab.Screen name="Home" component={HomePage} />
      <Tab.Screen 
        name="Cart" 
        component={CartPage} 
        options={{ 
          tabBarBadge: cartState.cartCount > 0 ? cartState.cartCount : undefined,
          tabBarBadgeStyle: { backgroundColor: '#2D3436', color: 'white' }
        }} 
      />
      <Tab.Screen name="Profile" component={ProfilePage} />
    </Tab.Navigator>
  );
}

export default function AppIndex() {
  return (
    <StoreProvider>
      <ProductProvider>
        <PaperProvider theme={theme} settings={{ icon: props => <Ionicons {...props} /> }}>
          <NavigationContainer>
            <Stack.Navigator initialRouteName="Landing" screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Landing" component={LandingPage} />
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Signup" component={SignupScreen} />
              <Stack.Screen name="MainTabs" component={MainTabs} />
            </Stack.Navigator>
          </NavigationContainer>
        </PaperProvider>
      </ProductProvider>
    </StoreProvider>
  );
}