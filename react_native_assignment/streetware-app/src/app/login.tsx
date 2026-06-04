import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { TextInput, Button } from 'react-native-paper'; // DIRECT PAPER IMPORT
import { StoreContext } from '../store';

export default function LoginScreen({ navigation }: any) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { setProfile, setIsLoggedIn, registeredUser } = useContext(StoreContext);

  const handleLogin = async () => {
    if (registeredUser && registeredUser.username === username && registeredUser.password === password) {
      setProfile(registeredUser);
      setIsLoggedIn(true);
      navigation.replace('MainTabs');
      return;
    }

    try {
      const response = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, expiresInMins: 60 }),
      });
      const data = await response.json();
      if (response.ok) {
        setProfile(data);
        setIsLoggedIn(true);
        navigation.replace('MainTabs');
      } else {
        Alert.alert('Access Denied', data.message || 'Invalid credentials.');
      }
    } catch (error) {
      Alert.alert('Error', 'Unable to connect.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>SIGN IN.</Text>
        <Text style={styles.subtitle}>Welcome back to Aesthete.</Text>
      </View>
      
      <View style={styles.form}>
        <TextInput
          mode="outlined"
          label="Username or Email"
          value={username}
          onChangeText={setUsername}
          style={styles.input}
          outlineColor="#DFE6E9"
          activeOutlineColor="#2D3436"
          theme={{ roundness: 0, colors: { background: '#FFFFFF' } }}
        />
        
        <TextInput
          mode="outlined"
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
          outlineColor="#DFE6E9"
          activeOutlineColor="#2D3436"
          theme={{ roundness: 0, colors: { background: '#FFFFFF' } }}
        />
        
        <Button
          mode="contained"
          onPress={handleLogin}
          buttonColor="#FF7F50"
          textColor="#FFFFFF"
          style={styles.button}
          contentStyle={{ paddingVertical: 8 }}
          labelStyle={styles.buttonText}
          theme={{ roundness: 0 }}
        >
          AUTHENTICATE
        </Button>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Signup')} style={styles.footerLink}>
        <Text style={styles.footerText}>New here? <Text style={styles.footerBold}>Create an account.</Text></Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', paddingHorizontal: 35, justifyContent: 'center' },
  header: { marginBottom: 40 },
  title: { fontSize: 36, fontWeight: '900', color: '#2D3436', letterSpacing: 2 },
  subtitle: { fontSize: 16, color: '#636E72', marginTop: 10 },
  form: { marginBottom: 20 },
  input: { marginBottom: 16, fontSize: 14, fontWeight: '600' },
  button: { marginTop: 10, borderRadius: 0 },
  buttonText: { fontSize: 13, fontWeight: '900', letterSpacing: 2 },
  footerLink: { alignItems: 'center', marginTop: 20 },
  footerText: { color: '#636E72', fontSize: 14 },
  footerBold: { color: '#2D3436', fontWeight: '800' }
});