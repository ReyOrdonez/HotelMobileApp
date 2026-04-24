import { AntDesign } from "@expo/vector-icons";
import { ScrollView, StyleSheet } from "react-native";

import HotelCard from "@/components/HotelCard";
import { Text, View } from "@/components/Themed";
import SearchBar from "@/components/searchBar";

export default function TabOneScreen() {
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
          contentContainerStyle={{ paddingHorizontal: 10 }}
          showsHorizontalScrollIndicator={false}
        >
          <HotelCard
            imageUri="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/ce/3c/cc/safi-royal-luxury-towers.jpg"
            title="Departamento en Monterrey Centro"
            price="3,752"
            rating={5}
          />
          <HotelCard
            imageUri="https://img.freepik.com/free-photo/luxury-bedroom-hotel_1150-10836.jpg?semt=ais_hybrid&w=740&q=80"
            title="Departamento en Monterrey Centro"
            price="3,752"
            rating={5}
          />
          <HotelCard
            imageUri="https://img.freepik.com/free-photo/luxury-bedroom-hotel_1150-10836.jpg?semt=ais_hybrid&w=740&q=80"
            title="Departamento en Monterrey Centro"
            price="3,752"
            rating={5}
          />
        </ScrollView>
        <Text style={styles.title}>
          Disponibles este fin de semana{" "}
          <AntDesign name="right" size={18} color="#4f4f4f" />
        </Text>
        <ScrollView
          style={styles.scrollList}
          horizontal={true}
          contentContainerStyle={{ paddingHorizontal: 10 }}
          showsHorizontalScrollIndicator={false}
        >
          <HotelCard
            imageUri="https://img.freepik.com/free-photo/luxury-bedroom-hotel_1150-10836.jpg?semt=ais_hybrid&w=740&q=80"
            title="Departamento en Monterrey Centro"
            price="3,752"
            rating={5}
          />
          <HotelCard
            imageUri="https://img.freepik.com/free-photo/luxury-bedroom-hotel_1150-10836.jpg?semt=ais_hybrid&w=740&q=80"
            title="Departamento en Monterrey Centro"
            price="3,752"
            rating={5}
          />
          <HotelCard
            imageUri="https://img.freepik.com/free-photo/luxury-bedroom-hotel_1150-10836.jpg?semt=ais_hybrid&w=740&q=80"
            title="Departamento en Monterrey Centro"
            price="3,752"
            rating={5}
          />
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
