import { AntDesign } from "@expo/vector-icons";
import { Link } from "expo-router";
import React from "react";
import { Image, StyleSheet } from "react-native";
import { Text, View } from "./Themed";

type Props = {
  hotel: Hotel;
};
type Hotel = {
  id: number;
  imageUri: string;
  title: string;
  price: string;
  rating: number;
};

const HotelCard = ({ hotel }: Props) => {
  return (
    <View style={styles.cardContainer}>
      <Link href={{ pathname: "../(details)/[id]", params: { id: hotel.id } }}>
        <Image
          source={{ uri: hotel.imageUri }}
          style={styles.image}
          resizeMode="cover"
        />

        <View style={styles.infoContainer}>
          <Text style={styles.title}>{hotel.title}</Text>

          <Text style={styles.price}>${hotel.price} por 2 noches</Text>

          <View style={styles.ratingContainer}>
            <AntDesign name="star" size={10} color="#757575" />
            <Text style={styles.ratingText}>{hotel.rating}</Text>
          </View>
        </View>
      </Link>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: 175,
    marginVertical: 10,
    marginHorizontal: 15,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 175,
    borderRadius: 15,
  },
  infoContainer: {
    paddingTop: 10,
  },
  title: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 4,
  },
  price: {
    fontSize: 12,
    opacity: 0.4,
    marginBottom: 6,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingText: {
    marginLeft: 5,
    fontSize: 11,
    fontWeight: "500",
  },
});

export default HotelCard;
