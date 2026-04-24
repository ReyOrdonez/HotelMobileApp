import { StyleSheet } from "react-native";

import { Text, View } from "@/components/Themed";

import SearchBar from "@/components/searchBar";

export default function TabOneScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hotels</Text>
      <View
        style={styles.separator}
        lightColor="#eee"
        darkColor="rgba(255,255,255,0.1)"
      />
      <SearchBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 50,
    alignItems: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
  },
  separator: {
    marginVertical: 30,
    height: 2,
    width: "80%",
  },
});
