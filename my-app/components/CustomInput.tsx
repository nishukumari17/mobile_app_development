import React, { useState } from "react";
import { View, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CustomInput({
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  variant = "outline",
  icon,
}: any) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  // Determine if text should actively be masked
  const shouldSecure = secureTextEntry && !isPasswordVisible;

  return (
    <View
      style={[
        styles.container,
        variant === "rounded" && styles.roundedContainer,
        variant === "outline" && styles.outlineContainer,
        variant === "underline" && styles.underlineContainer,
      ]}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={22}
          color="#8a7da1"
          style={styles.icon}
        />
      )}

      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={shouldSecure}
        placeholderTextColor="#a69cb7"
        style={styles.input}
      />

      {/* Show dynamic eye toggle icon only for password types */}
      {secureTextEntry && (
        <TouchableOpacity 
          onPress={() => setIsPasswordVisible(!isPasswordVisible)}
          style={styles.rightIconWrapper}
        >
          <Ionicons
            name={isPasswordVisible ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="#8a7da1"
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    paddingHorizontal: 16,
    height: 56,
  },
  input: {
    flex: 1,
    height: "100%",
    fontSize: 15,
    color: "#3a2d50",
  },
  icon: {
    marginRight: 12,
  },
  rightIconWrapper: {
    padding: 4,
  },
  roundedContainer: {
    backgroundColor: "rgba(224, 149, 163, 0.25)",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "rgba(224, 149, 163, 0.4)",
  },
  outlineContainer: {
    backgroundColor: "#f7f5fa",
    borderWidth: 1.5,
    borderColor: "#e3dfeb",
    borderRadius: 28,
  },
  underlineContainer: {
    borderBottomWidth: 1.5,
    borderBottomColor: "#6c5294",
    backgroundColor: "transparent",
    paddingHorizontal: 4,
    borderRadius: 0,
  },
});