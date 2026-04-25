export type Hotel = {
  imageUri: string;
  title: string;
  price: string;
  rating: number;
};

export default function fetchData(): Promise<Hotel[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data: Hotel[] = [
        {
          imageUri:
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/ce/3c/cc/safi-royal-luxury-towers.jpg",
          title: "Hotel SAFI Centro",
          price: "3,752",
          rating: 4.8,
        },
        {
          imageUri:
            "https://safihotel.com/wp-content/uploads/safi-monterrey-valle-Alberca-01.jpg",
          title: "Hotel SAFI Valle",
          price: "2,645",
          rating: 4.6,
        },
        {
          imageUri: "https://i.ytimg.com/vi/M3DjGAAsAHU/maxresdefault.jpg",
          title: "Hotel Safi Metropolitan",
          price: "2,667",
          rating: 4.6,
        },
      ];
      resolve(data);
    }, 2000);
  });
}
