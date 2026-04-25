import { Text, View } from "@/components/Themed";
import { AntDesign } from "@expo/vector-icons";
import { Link, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, StyleSheet, TouchableOpacity } from "react-native";

import type { Hotel } from "@/constants/hotelsData";

import { fetchHotel } from "@/constants/hotelsData";

export default function HotelInfo() {
  const { id } = useLocalSearchParams();
  const [hotel, setHotel] = useState<Hotel>();

  useEffect(() => {
    async function loadHotel() {
      const data = await fetchHotel(Number(id));
      setHotel(data);
    }
    loadHotel();
  }, [id]);

  return (
    <View style={styles.mainContainer}>
      <Stack.Screen options={{ headerShown: false }} />
      <Image
        source={{ uri: hotel?.imageUri }}
        style={styles.backgroundImage}
        resizeMode="cover"
      />
      <Link style={styles.backLink} href={{ pathname: "/(tabs)" }}>
        <AntDesign name="left" size={30} color="#000000" />
      </Link>
      <View style={styles.cardContainer}>
        <Text style={styles.title}>{hotel?.title}</Text>
        <Text style={styles.desc}>{hotel?.desc}</Text>
        <Text style={styles.desc}>{hotel?.details}</Text>
        <View style={styles.ratingContainer}>
          <View>
            <Text style={styles.rating}>{hotel?.rating}</Text>
            <View style={styles.starContainer}>
              {Array(Math.round(hotel?.rating || 0))
                .fill(0)
                .map((_, index) => (
                  <AntDesign
                    name="star"
                    size={10}
                    color="#757575"
                    key={index}
                  />
                ))}
            </View>
          </View>
          <View>
            <Text style={styles.rating}>25</Text>
            <Text>Evaluaciones</Text>
          </View>
        </View>
        <View>
          <Text style={styles.services}>Lo que ofrece este lugar</Text>
          <View style={styles.servicesDetailsContainer}>
            <AntDesign name="wifi" size={25} color="#757575" />
            <Text style={styles.servicesDetails}>Wifi</Text>
          </View>
          <View style={styles.servicesDetailsContainer}>
            <AntDesign name="car" size={25} color="#757575" />
            <Text style={styles.servicesDetails}>Estacionamiento</Text>
          </View>
          <View style={styles.servicesDetailsContainer}>
            <AntDesign name="desktop" size={25} color="#757575" />
            <Text style={styles.servicesDetails}>Area de trabajo</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.reserveButton}
          onPress={() => alert("¡Reserva realizada!")}
        >
          <Text style={styles.buttonText}>Reservar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1, // Ocupa toda la pantalla
  },
  backgroundImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: 350,
    zIndex: 1,
  },
  cardContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "65%",
    zIndex: 2,
    paddingHorizontal: 20,

    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  title: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 30,
  },
  desc: {
    textAlign: "center",
    opacity: 0.5,
    fontSize: 14,
    marginTop: 30,
  },
  ratingContainer: {
    flexDirection: "row",
    marginTop: 30,
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  starContainer: {
    flex: 1,
    flexDirection: "row",
    marginTop: 2,
  },
  rating: {
    textAlign: "center",
    fontWeight: "bold",
    opacity: 0.8,
  },
  services: {
    marginTop: 30,
    fontSize: 20,
    fontWeight: "bold",
  },
  servicesDetailsContainer: {
    marginTop: 15,
    flexDirection: "row",
    alignContent: "center",
  },
  servicesDetails: {
    fontSize: 18,
    fontWeight: "500",
    paddingHorizontal: 10,
  },
  reserveButton: {
    position: "absolute",
    right: 20,
    bottom: 50,
    backgroundColor: "#FF385C", // Color clásico de apps de reserva
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 20,
    width: 120,
  },
  buttonText: {
    color: "#fff",
  },
  backLink: {
    position: "absolute",
    left: 20,
    top: 50,
    zIndex: 10,
    backgroundColor: "#fff",
    borderRadius: 100,
    padding: 5,
  },
});
