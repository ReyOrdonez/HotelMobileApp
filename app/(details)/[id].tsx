import { Text, View } from "@/components/Themed";
import { AntDesign } from "@expo/vector-icons";
import { Link, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, TouchableOpacity } from "react-native";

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
        <ScrollView showsHorizontalScrollIndicator={false}>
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
          <View style={styles.bottomSpace}></View>
        </ScrollView>
        <View style={styles.reserveButtonContainer}>
          <View style={styles.pricesContainer}>
            <Text style={styles.prevPrice}>$4,672 MXN</Text>
            <Text style={styles.price}>${hotel?.price} MXN</Text>
          </View>

          <Text style={styles.time}>por 2 noches - 12-10 de mayo</Text>
          <TouchableOpacity
            style={styles.reserveButton}
            onPress={() => alert("¡Reserva realizada!")}
          >
            <Text style={styles.buttonText}>Reservar</Text>
          </TouchableOpacity>
        </View>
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
    flex: 1,
    marginTop: 320,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "65%",
    zIndex: 2,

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
    marginHorizontal: 20,
  },
  servicesDetailsContainer: {
    marginTop: 15,
    flexDirection: "row",
    alignContent: "center",
    marginHorizontal: 20,
  },
  servicesDetails: {
    fontSize: 18,
    fontWeight: "500",
    paddingHorizontal: 10,
  },
  bottomSpace: {
    minHeight: 190,
  },
  reserveButtonContainer: {
    position: "absolute",
    bottom: 50,
    width: "100%",
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
    borderStyle: "solid",
    borderTopWidth: 1,
    borderColor: "#cdcdcd",
  },
  reserveButton: {
    backgroundColor: "#fb176b",
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 25,
    width: "90%",
  },
  buttonText: {
    color: "#ececec",
    fontFamily: "Montserrat",
    fontSize: 18,
    textAlign: "center",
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
  pricesContainer: {
    flexDirection: "row",
    width: "100%",
    paddingTop: 15,
  },
  prevPrice: {
    fontSize: 15,
    fontWeight: "bold",
    textDecorationLine: "line-through",
    opacity: 0.5,
    paddingHorizontal: 15,
  },
  price: {
    fontSize: 15,
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
  time: {
    opacity: 0.5,
    width: "100%",
    textAlign: "left",
    paddingLeft: 15,
    marginVertical: 10,
  },
});
