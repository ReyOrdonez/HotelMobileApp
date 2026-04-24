import { Ionicons } from "@expo/vector-icons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useState } from "react";
import { StyleSheet, TextInput } from "react-native";
import { View } from "./Themed";

function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>["name"];
  color: string;
}) {
  return <FontAwesome size={22} style={{ marginBottom: -3 }} {...props} />;
}

export default function SearchBar() {
  const [search, setSearch] = useState("");
  return (
    <View style={styles.container}>
      <View style={styles.searchSection}>
        <Ionicons
          name="search"
          size={20}
          color="#474747"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.input}
          placeholder="Busca tu hotel..."
          value={search}
          onChangeText={(text) => setSearch(text)}
          placeholderTextColor="#474747"
        />
        {search.length > 0 && (
          <Ionicons
            name="close-circle"
            size={20}
            color="#888"
            onPress={() => setSearch("")}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    width: "95%",
  },
  searchSection: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 50,
    paddingHorizontal: 15,
    height: 50,
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ececec",
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    fontSize: 16,
    color: "#000",
    fontWeight: "bold",
  },
});
