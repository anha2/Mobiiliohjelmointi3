import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { StyleSheet, TextInput, View, Button, Text, TouchableOpacity, FlatList } from "react-native";

export default function App() {
  const [eka, setEka] = useState("");
  const [toka, setToka] = useState("");
  const [vastaus, setVastaus] = useState(null);
  const [historia, setHistoria] = useState([]);

  const laskeSumma = () => {
    const tulos = Number(eka) + Number(toka);
    setVastaus(tulos);
    setHistoria([...historia, { key: `${eka} + ${toka} = ${tulos}` }]);
  };

  const laskeErotus = () => {
    const tulos = Number(eka) - Number(toka);
    setVastaus(tulos);
    setHistoria([...historia, { key: `${eka} - ${toka} = ${tulos}` }]);
  };

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 24, marginBottom: 20, marginTop: 100 }}>{vastaus == null ? "Syötä kaksi arvoa" : `Vastaus: ${vastaus}`}</Text>

      <View style={{ flexDirection: "row", marginBottom: 10 }}>
        <TextInput
          keyboardType="numeric"
          onChangeText={setEka}
          value={eka}
          placeholder=""
          style={{ borderWidth: 2, width: 100, padding: 10, marginRight: 10, textAlign: "center" }}
        />

        <TextInput
          keyboardType="numeric"
          onChangeText={setToka}
          value={toka}
          placeholder=""
          style={{ borderWidth: 2, width: 100, padding: 10, textAlign: "center" }}
        />
      </View>

      <View style={{ flexDirection: "row", justifyContent: "center", width: 200, marginTop: 20 }}>
        <TouchableOpacity style={styles.button} onPress={laskeSumma}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={laskeErotus}>
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#888" }]}
          onPress={() => {
            setEka("");
            setToka("");
            setVastaus(null);
            setHistoria([]);
          }}
        >
          <Text style={[styles.buttonText, { fontSize: 14 }]}>Reset</Text>
        </TouchableOpacity>
      </View>

      <Text style={{ marginTop: 30, fontWeight: "bold" }}>Historia:</Text>
      <FlatList data={historia} renderItem={({ item }) => <Text>{item.key}</Text>} style={{ marginTop: 10, width: 220 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fac8eaff",
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    backgroundColor: "#a615b3ff",
    padding: 12,
    borderRadius: 8,
    width: 80,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});
