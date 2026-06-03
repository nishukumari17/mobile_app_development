import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

export default function LoginScreen({ changeScreen, loginSuccess }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    console.log("Email:", email);
    console.log("Password:", password);

    // This triggers the screen state switch in index.tsx to take you to the dashboard
    if (loginSuccess) {
      loginSuccess();
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} bounces={false}>
      <LinearGradient colors={["#5c3b94", "#b86295", "#e697a4"]} style={styles.backgroundGradient}>
        
        {/* Header Branding Container */}
        <View style={styles.headerContainer}>
          <View style={styles.brandingIconWrapper}>
            <Ionicons name="key-outline" size={32} color="#fff" />
          </View>
          <Text style={styles.mainHeaderTitle}>Welcome Back</Text>
          <Text style={styles.mainHeaderSubtitle}>Login to continue your journey</Text>
        </View>

        {/* Centralized Form Card */}
        <View style={styles.cardContainer}>
          <Text style={styles.cardFormTitle}>Login</Text>

          <CustomInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            icon="mail-outline"
            variant="outline"
          />

          <CustomInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
            icon="lock-closed-outline"
            variant="underline"
          />

          <View style={styles.buttonSpacing}>
            <CustomButton label="Login" onPress={handleLogin} variant="primary" />
          </View>

          {/* Styled Custom Horizontal Divider lines */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Sign-in Buttons */}
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialButton}>
              <Ionicons name="logo-google" size={22} color="#db4437" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Ionicons name="logo-apple" size={22} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Ionicons name="logo-facebook" size={22} color="#1877f2" />
            </TouchableOpacity>
          </View>

          {/* Bottom Nav Link Switch */}
          <TouchableOpacity onPress={changeScreen} style={styles.switchLinkWrapper}>
            <Text style={styles.switchNormalText}>
              Don’t have an account? <Text style={styles.switchHighlightText}>Sign Up</Text>
            </Text>
          </TouchableOpacity>
        </View>

      </LinearGradient>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: "#fcfbfe",
  },
  backgroundGradient: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  brandingIconWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.4)",
  },
  mainHeaderTitle: {
    fontSize: 32,
    fontWeight: "700",
    color: "#ffffff",
    letterSpacing: -0.5,
  },
  mainHeaderSubtitle: {
    fontSize: 15,
    color: "rgba(255, 255, 255, 0.85)",
    marginTop: 4,
  },
  cardContainer: {
    backgroundColor: "#ffffff",
    width: "100%",
    maxWidth: 450, 
    borderRadius: 32,
    paddingHorizontal: 28,
    paddingVertical: 36,
    shadowColor: "#2c1a4d",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
  },
  cardFormTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#2c1e47",
    textAlign: "center",
    marginBottom: 26,
    letterSpacing: -0.5,
  },
  buttonSpacing: {
    marginTop: 8,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#ece9f2",
  },
  dividerText: {
    marginHorizontal: 12,
    color: "#968da8",
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1.2,
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    marginBottom: 24,
  },
  socialButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#edeaf4",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#5c3b94",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  switchLinkWrapper: {
    alignItems: "center",
  },
  switchNormalText: {
    fontSize: 14,
    color: "#73678a",
  },
  switchHighlightText: {
    fontWeight: "700",
    color: "#5c3b94",
  },
});