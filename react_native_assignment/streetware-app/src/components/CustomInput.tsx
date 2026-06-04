import React from 'react';
import { StyleSheet, View } from 'react-native';
import { TextInput } from 'react-native-paper';

export default function CustomInput({ label, placeholder, value, onChangeText, secureTextEntry }: any) {
  return (
    <View style={styles.container}>
      <TextInput
        mode="outlined"
        label={label}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        outlineColor="#DFE6E9"
        activeOutlineColor="#2D3436"
        textColor="#2D3436"
        style={styles.input}
        theme={{
          roundness: 0, // Forces sharp corners
          colors: {
            onSurfaceVariant: '#B2BEC3', // Unfocused label color
          },
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    marginBottom: 16 
  },
  input: {
    backgroundColor: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
  }
});