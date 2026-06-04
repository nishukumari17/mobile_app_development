import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { TextInput, Button } from 'react-native-paper'; // DIRECT PAPER IMPORT
import { StoreContext } from '../store';

export default function SignupScreen({ navigation }: any) {
  const [firstName, setFirstName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { setRegisteredUser } = useContext(StoreContext);

  const handleSignup = () => {
    if (!firstName || !username || !password) {
      Alert.alert('Incomplete', 'Please fill out all fields.');
      return;
    }
    setRegisteredUser({ firstName, username, password });
    Alert.alert('Success', 'Account created. You may now log in.', [
      { text: 'OK', onPress: () => navigation.navigate('Login') }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>JOIN US.</Text>
        <Text style={styles.subtitle}>Curate your lifestyle.</Text>
      </View>
      
      <View style={styles.form}>
        <TextInput
          mode="outlined"
          label="First Name"
          value={firstName}
          onChangeText={setFirstName}
          style={styles.input}
          outlineColor="#DFE6E9"
          activeOutlineColor="#2D3436"
          theme={{ roundness: 0, colors: { background: '#FFFFFF' } }}
        />
        
        <TextInput
          mode="outlined"
          label="Username"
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
          onPress={handleSignup}
          buttonColor="#FF7F50"
          textColor="#FFFFFF"
          style={styles.button}
          contentStyle={{ paddingVertical: 8 }}
          labelStyle={styles.buttonText}
          theme={{ roundness: 0 }}
        >
          REGISTER
        </Button>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.footerLink}>
        <Text style={styles.footerText}>Already have an account? <Text style={styles.footerBold}>Sign in.</Text></Text>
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