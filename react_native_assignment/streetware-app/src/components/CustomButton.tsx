import React from 'react';
import { StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';

export default function CustomButton({ title, onPress, variant = 'primary' }: any) {
  const isOutline = variant === 'outline';

  return (
    <Button
      mode={isOutline ? "outlined" : "contained"}
      onPress={onPress}
      style={[styles.button, isOutline && styles.outlineBorder]}
      buttonColor={isOutline ? "transparent" : "#FF7F50"}
      textColor={isOutline ? "#2D3436" : "#FFFFFF"}
      labelStyle={styles.text}
      contentStyle={styles.content}
      theme={{ roundness: 0 }} // Forces sharp corners
    >
      {title}
    </Button>
  );
}

const styles = StyleSheet.create({
  button: {
    marginBottom: 15,
    borderRadius: 0, 
  },
  content: {
    paddingVertical: 8, 
  },
  outlineBorder: {
    borderColor: '#2D3436',
    borderWidth: 1.5,
  },
  text: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 2,
  }
});