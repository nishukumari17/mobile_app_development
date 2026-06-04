import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import CustomButton from './CustomButton';

export default function LandingPage({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.brand}>AESTHETE</Text>
        <Text style={styles.tagline}>Curated essentials for the modern minimalist.</Text>
      </View>
      <View style={styles.footer}>
        <CustomButton title="Shop Collection" onPress={() => navigation.navigate('Login')} />
        <CustomButton title="Create Account" variant="outline" onPress={() => navigation.navigate('Signup')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', justifyContent: 'space-between' },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: 35 },
  brand: { fontSize: 40, fontWeight: '900', color: '#2D3436', letterSpacing: 6, marginBottom: 15 },
  tagline: { fontSize: 16, color: '#636E72', lineHeight: 24, paddingRight: 40, letterSpacing: 0.5 },
  footer: { paddingHorizontal: 35, paddingBottom: 50 }
});