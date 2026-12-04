// Deewane specific content that is not part of the generic SiteConfig.
// Every line is sourced: dish names and descriptions from Deewane's Uber Eats menu,
// captions and lines in Hindi from Deewane's own Instagram posts.
import type { Img } from "@/lib/types";

export const UBER_URL = "https://www.ubereats.com/ca/store/deewane-cafe-and-restaurant-7071-airport-road/Z2699bwoWsC6SAAE5Hxrlw";
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Deewane+Cafe+and+Restaurant+7071+Airport+Road+Mississauga+ON+L4T+4J3";

export type Scene = { title: string; hindi?: string; line: string; img: Img; veg?: boolean };

// "Now showing": the signature reel
export const scenes: Scene[] = [
  {
    title: "Purani Dilli Seekh Kebab",
    hindi: "पुरानी दिल्ली",
    line: "Tender seekh kebabs in a rich, creamy sauce with pomegranate. Their all time bestseller.",
    img: { src: "/images/seekh-kebab.jpg", alt: "Seekh kebabs in a creamy sauce topped with pomegranate seeds and coriander" },
  },
  {
    title: "Bhalla Papdi Chaat",
    hindi: "चाट",
    line: "Soft bhallas, crispy papdi, yogurt, sweet and tangy chutneys, pomegranate.",
    veg: true,
    img: { src: "/images/m-bhalla-papdi-chaat.jpg", alt: "Bhalla papdi chaat in a printed Deewane bowl" },
  },
  {
    title: "Chicken Momos",
    hindi: "मोमोज़",
    line: "Six to a plate: tandoori, malai, kurkure, chilli garlic or cheese lapetu.",
    img: { src: "/images/m-chicken-momos.jpg", alt: "Chicken momos in a glossy chilli sauce in a printed Deewane bowl" },
  },
  {
    title: "Paneer Tikka Bowl",
    hindi: "पनीर",
    line: "Wholesome, flavourful, and a full meal in one bowl.",
    veg: true,
    img: { src: "/images/paneer-tikka-bowl.jpg", alt: "Paneer tikka bowl with olives, onions and greens" },
  },
  {
    title: "Kathi Rolls",
    hindi: "रोल",
    line: "Flaky golden paratha, fillings from malai murgh to masala chaap, mint chutney on the side.",
    img: { src: "/images/kathi-roll.jpg", alt: "A kathi roll cut open beside a printed wrapper and salad" },
  },
  {
    title: "Pav Bhaji",
    hindi: "पाव भाजी",
    line: "Buttery pav, rich bhaji, onions and lime. A street special.",
    veg: true,
    img: { src: "/images/pav-bhaji.jpg", alt: "Pav bhaji with buttered buns, onions and lime in a tray" },
  },
  {
    title: "Crispy Fish",
    hindi: "मछली",
    line: "Spiced batter, fried golden. Crunchy outside, juicy inside.",
    img: { src: "/images/crispy-fish.jpg", alt: "Crispy fried fish with lemon wedges in a Deewane bowl" },
  },
  {
    title: "Shakes and jars",
    hindi: "मीठा",
    line: "Mango, dry fruit, Lotus Biscoff and Nutella brownie, plus dessert jars.",
    img: { src: "/images/shakes.jpg", alt: "A row of thick shakes topped with whipped cream beside a brownie dessert jar" },
  },
];

export const chais = [
  { name: "Gud Aali Trucker Chai", note: "Brewed strong with jaggery, dhaba style" },
  { name: "Adrak Aali Karak Chai", note: "Karak chai with fresh ginger" },
  { name: "Elaichi Aali Hill Station Chai", note: "Fragrant with crushed cardamom" },
];

export const coffees = ["Delhi Wali Cold Coffee", "Chammak Challo Rasmalai Latte", "Viah Wali Hot Coffee", "Rose Milk Latte"];

export const posters: (Img & { caption: string })[] = [
  { src: "/images/poster-train.jpg", alt: "Illustrated poster: a couple on a train door under the words Agla station: Deewane", caption: "Agla station: Deewane" },
  { src: "/images/poster-cassette.jpg", alt: "Illustrated poster of a cassette tape with the words Bade achche lagte hai", caption: "Bade achche lagte hai" },
  { src: "/images/poster-storefront.jpg", alt: "Illustrated poster of the Deewane storefront at sunset with two filmy characters", caption: "Grand theft ft. Deewane" },
  { src: "/images/poster-tv.jpg", alt: "Illustrated poster of a vintage television reading Chaat, chai, charcha", caption: "Chaat, chai, charcha" },
  { src: "/images/poster-matchbox.jpg", alt: "Illustrated poster of a Deewane matchbox on a wooden table", caption: "Deewane, coming soon" },
  { src: "/images/poster-drive.jpg", alt: "Illustrated poster of a couple driving into the Mississauga skyline", caption: "Mississauga, your scene" },
];
