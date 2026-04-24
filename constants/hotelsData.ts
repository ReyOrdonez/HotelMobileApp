export default function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = [
        {
          image:
            "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/ce/3c/cc/safi-royal-luxury-towers.jpg",
          title: "Hotel SAFI Centro",
        },
      ];
    }, 2000);
  });
}
