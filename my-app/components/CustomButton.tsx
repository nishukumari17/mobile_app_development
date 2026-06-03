import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function CustomButton({
  label,
  onPress,
  variant = "primary",
}: any) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.88}
      style={styles.buttonWrapper}
    >
      {variant === "primary" ? (
        <LinearGradient
          colors={["#ee8896", "#e06579"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>{label}</Text>
        </LinearGradient>
      ) : (
        <View style={styles.secondaryButton}>
          <Text style={styles.secondaryText}>{label}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  buttonWrapper: {
    marginTop: 10,
    width: "100%",
  },
  button: {
    height: 54,
    borderRadius: 27,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#e06579",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  secondaryButton: {
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: "#ee8896",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
  },
  secondaryText: {
    color: "#ee8896",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
});