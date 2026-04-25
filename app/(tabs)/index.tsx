import HotelCard from "@/components/HotelCard";
import { Text, View } from "@/components/Themed";
import SearchBar from "@/components/searchBar";
import { fetchData } from "@/constants/hotelsData";
import { AntDesign } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet } from "react-native";

import type { Hotel } from "@/constants/hotelsData";

export default function TabOneScreen() {
  const [dataList, setDataList] = useState<Hotel[]>([]);

  useEffect(() => {
    async function FetchData() {
      const data = await fetchData();
      setDataList(data);
    }
    FetchData();
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView>
        <SearchBar />
        <Text style={styles.title}>
          Alojamientos populares en Monterrey{" "}
          <AntDesign name="right" size={18} color="#4f4f4f" />
        </Text>
        <ScrollView
          style={styles.scrollList}
          horizontal={true}
          contentContainerStyle={{ paddingHorizontal: 10, minHeight: 300 }}
          showsHorizontalScrollIndicator={false}
        >
          {dataList.map((hotel, index) => (
            <HotelCard hotel={hotel} key={index} />
          ))}
        </ScrollView>
        <Text style={styles.title}>
          Disponibles este fin de semana{" "}
          <AntDesign name="right" size={18} color="#4f4f4f" />
        </Text>
        <ScrollView
          style={styles.scrollList}
          horizontal={true}
          contentContainerStyle={{ paddingHorizontal: 10, minHeight: 300 }}
          showsHorizontalScrollIndicator={false}
        >
          {dataList.map((hotel, index) => (
            <HotelCard hotel={hotel} key={index} />
          ))}
        </ScrollView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    height: "auto",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "left",
    marginVertical: 20,
    alignContent: "center",
    marginLeft: 15,
  },
  text: {
    fontSize: 10,
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: "80%",
  },
  scrollList: {},
});
