export type Review = {
  id: string;
  name: string;
  title: string;
  body: string;
  rating: 5;
};

export const reviews: Review[] = [
  {
    id: "jessica",
    name: "Jessica R.",
    title: "Best pillow I’ve ever had!",
    body: "Been sleeping on this little cloud for a month now and I LOVE it! It’s so so soft and makes me feel like a well rested baby. Thank you, Kerim Pillows!",
    rating: 5,
  },
  {
    id: "alex",
    name: "Alex S.",
    title: "Finally found the perfect pillow!",
    body: "I was a skeptic until I laid my lovely head on this pillow. I was really shocked that the pillow kept its fluff this long. I love it and will be buying more.",
    rating: 5,
  },
  {
    id: "stephanie",
    name: "Stephanie L.",
    title: "Seriously THE best!",
    body: "These are the SOFTEST and coziest pillows ever! I have to get into bed fast before my dogs take them!",
    rating: 5,
  },
];
