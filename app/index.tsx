import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import {router} from "expo-router";

export default function App() {
  const [name, setName] = useState("");

  function handleContinue() {
    console.log("Button clicked. Name is:", name);

    if (name.trim() === "") {
      Alert.alert("Missing Name", "Please fill out your name");
      return;
    }

    Alert.alert("Hello", `Welcome ${name}`);
      router.push({
      pathname:"/profile",
      params: {name},
    });
    
    setName("");

  
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My First Expo App</Text>

      <Text style={styles.subtitle}>Welcome to React Native</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

      <PrimaryButton title="Continue" onPress={handleContinue} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 20,
  },
  input: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 16,
  },
});