import React from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import HomeScreen from './app/index'; // Imports your login/signup toggle logic

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {/* Renders the index screen which controls showing Login or Signup */}
      <HomeScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5', // Matches your screen background color
  },
});