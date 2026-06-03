import React, { useState } from "react";
import LoginScreen from "./login";
import SignupScreen from "./signup";
import HomePage from "./home";

export default function HomeScreen() {
  const [screen, setScreen] = useState("login");

  return (
    <>
      {screen === "login" ? (
        <LoginScreen
          changeScreen={() => setScreen("signup")}
          loginSuccess={() => setScreen("home")}
        />
      ) : screen === "signup" ? (
        <SignupScreen changeScreen={() => setScreen("login")} />
      ) : (
        <HomePage />
      )}
    </>
  );
}