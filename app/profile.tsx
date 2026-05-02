import { StyleSheet, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import PrimaryButton from "../components/PrimaryButton";

export default function ProfileScreen() {
  
      const {name} = useLocalSearchParams();


  return (


    <View style={styles.container}>
      <Text style={styles.title}>Profile Screen</Text>

      <Text style={styles.subtitle}>
        Welcome, {name || "Guest"}      
      </Text>

      <Text style={styles.subtitle}>
        This is your second Screen 
      </Text>

      <PrimaryButton
        title="Go Back Home"
        onPress={() => router.back()}
      />

          <View style={{ height: 12 }} />


       <PrimaryButton
        title="Go to Farm Setup"
        onPress={() => router.push("/farm-setup")}
      />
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
    fontSize: 22,
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    marginBottom: 20,
  },
});