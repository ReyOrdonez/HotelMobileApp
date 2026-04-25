export type Hotel = {
  id: number;
  imageUri: string;
  title: string;
  price: string;
  rating: number;
  desc: string;
  details: string;
};

const data: Hotel[] = [
  {
    id: 1,
    imageUri:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/ce/3c/cc/safi-royal-luxury-towers.jpg",
    title: "Hotel SAFI Centro",
    price: "3,752",
    rating: 4.8,
    desc: "Alojamiento entero: vivienda rentada en Monterrey, Mexico",
    details: "4 Huespedes - 2 habitaciones - 3 camas",
  },
  {
    id: 2,
    imageUri:
      "https://safihotel.com/wp-content/uploads/safi-monterrey-valle-Alberca-01.jpg",
    title: "Hotel SAFI Valle",
    price: "2,645",
    rating: 4.6,
    desc: "Alojamiento entero: vivienda rentada en Monterrey, Mexico",
    details: "4 Huespedes - 2 habitaciones - 3 camas",
  },
  {
    id: 3,
    imageUri: "https://i.ytimg.com/vi/M3DjGAAsAHU/maxresdefault.jpg",
    title: "Hotel Safi Metropolitan",
    price: "2,667",
    rating: 4.6,
    desc: "Alojamiento entero: vivienda rentada en Monterrey, Mexico",
    details: "4 Huespedes - 2 habitaciones - 3 camas",
  },
  {
    id: 4,
    imageUri:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/ce/3c/cc/safi-royal-luxury-towers.jpg",
    title: "Hotel SAFI Centro",
    price: "3,752",
    rating: 4.3,
    desc: "Alojamiento entero: vivienda rentada en Monterrey, Mexico",
    details: "4 Huespedes - 2 habitaciones - 3 camas",
  },
  {
    id: 5,
    imageUri:
      "https://safihotel.com/wp-content/uploads/safi-monterrey-valle-Alberca-01.jpg",
    title: "Hotel SAFI Valle",
    price: "2,645",
    rating: 4.6,
    desc: "Alojamiento entero: vivienda rentada en Monterrey, Mexico",
    details: "4 Huespedes - 2 habitaciones - 3 camas",
  },
  {
    id: 6,
    imageUri: "https://i.ytimg.com/vi/M3DjGAAsAHU/maxresdefault.jpg",
    title: "Hotel Safi Metropolitan",
    price: "2,667",
    rating: 4.6,
    desc: "Alojamiento entero: vivienda rentada en Monterrey, Mexico",
    details: "4 Huespedes - 2 habitaciones - 3 camas",
  },
];

export function fetchData(): Promise<Hotel[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(data);
    }, 2000);
  });
}

export function fetchHotel(id: number): Promise<Hotel> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const hotel = data.find((hotel) => hotel.id == id);
      if (!hotel) return;
      resolve(hotel);
    });
  });
}
