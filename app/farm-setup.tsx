import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import PrimaryButton from "../components/PrimaryButton";


export default function FarmSetupScreen(){

    const [farmName, setFarmName] = useState("");
    const [birdCount, setBirdCount] = useState("");
    const [location, setLocation] = useState("");

    const [savedFarm, setSavedFarm] = useState<{
    farmName: string;
    birdCount: number;
    location: string;
  } | null>(null);

    function handleSaveFarm(){ 

        let  birds = Number (birdCount);

        if(!farmName.trim()){
            Alert.alert("Missing Farm Name ", "Please Enter Farm Name");
            return;
        }

        if(birdCount.trim()==="" ||isNaN(birds)||birds<=0) {
            Alert.alert("INvalid Bird Count" , "Enter a valid number");
            return;
        }

        if(!location.trim()){
            Alert.alert("Please enter location");
            return;
        }
            
        setSavedFarm({
  farmName: farmName.trim(),
  birdCount: birds,
  location: location.trim(),
});

        Alert.alert(
            "Farm saved", 
            `Farm: ${farmName}\n Birds:${birdCount}\nLocation: ${location}`
        );

        setFarmName("");
        setBirdCount("");
        setLocation("");


        }

 return (
    <View style={styles.container}>
      <Text style={styles.title}>Farm Setup</Text>

      <Text style={styles.label}>Farm Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: Green Valley Farm"
        value={farmName}
        onChangeText={setFarmName}
      />

      <Text style={styles.label}>Number of Birds</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: 500"
        value={birdCount}
        onChangeText={setBirdCount}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Location</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: Kumasi"
        value={location}
        onChangeText={setLocation}
      />

      <PrimaryButton title="Save Farm" onPress={handleSaveFarm} />

      <View style={{ height: 12 }} />

      <PrimaryButton title="Go Back" onPress={() => router.back()} />

        {savedFarm && (
    <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Saved Farm Summary</Text>

        <Text style={styles.summaryText}>Farm: {savedFarm.farmName}</Text>
        <Text style={styles.summaryText}>Birds: {savedFarm.birdCount}</Text>
        <Text style={styles.summaryText}>Location: {savedFarm.location}</Text>
        </View>
)}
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
    marginBottom: 24,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 16,
  },

  summaryCard: {
  marginTop: 24,
  backgroundColor: "white",
  padding: 16,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: "#ddd",
},
summaryTitle: {
  fontSize: 18,
  fontWeight: "bold",
  marginBottom: 8,
},
summaryText: {
  fontSize: 15,
  marginBottom: 4,
},
});