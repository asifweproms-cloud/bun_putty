export interface MenuItem {
  name: string;
  price: string;
  note?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
  footerNote?: string;
}

export const ORDER_URL = "https://www.bunandpatty.ca/online-ordering";
export const INSTAGRAM_URL = "https://www.instagram.com/bunandpattycanada/";
export const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=293%20Dalhousie%20Street%2C%20Unit%20101%2C%20Ottawa";
export const PHONE_DISPLAY = "+1 613-789-3131";
export const PHONE_HREF = "tel:+16137893131";

export const favourites: (MenuItem & { image: string; alt: string; blurb: string })[] = [
  {
    name: "Double Cheeseburger",
    price: "$14.99",
    blurb: "Two smashed AAA beef patties with melted cheese.",
    image: "/images/fav-double.jpg",
    alt: "Double smashed beef cheeseburger with melted cheese",
  },
  {
    name: "Spicy Crispy Chicken",
    price: "$10.49",
    blurb: "Golden crispy chicken with a spicy kick.",
    image: "/images/fav-spicy-crispy.jpg",
    alt: "Spicy crispy chicken burger with sauce and lettuce",
  },
  {
    name: "Loaded Bowls",
    price: "from $13.99",
    blurb: "Crispy chicken or smashed beef over house-cut fries.",
    image: "/images/loaded-bowl.jpg",
    alt: "Loaded fries bowl with cheese and signature sauces",
  },
  {
    name: "Chicken Tenders & Fries",
    price: "$11.99",
    blurb: "Crispy tenders with house-cut fries.",
    image: "/images/fav-tenders.jpg",
    alt: "Crispy chicken tenders with house-cut fries",
  },
  {
    name: "Poutine",
    price: "$7.99",
    blurb: "House-cut fries with cheese and savoury gravy.",
    image: "/images/fav-poutine.jpg",
    alt: "Poutine with cheese and gravy",
  },
];

const styleNote = "Style — Regular or Spicy · Toppings included — Burger sauce · Lettuce · Tomato · Onion · Pickle";

export const menuCategories: MenuCategory[] = [
  {
    id: "smash",
    label: "Smash Burgers",
    footerNote: styleNote,
    items: [
      { name: "Classic Burger", price: "$8.99" },
      { name: "Cheeseburger", price: "$9.99" },
      { name: "Double Cheeseburger", price: "$14.99" },
      { name: "Triple Cheeseburger", price: "$19.99" },
      { name: "Spicy Double Patty", price: "$15.99" },
    ],
  },
  {
    id: "chicken-veggie",
    label: "Chicken & Veggie",
    footerNote: styleNote,
    items: [
      { name: "Crispy Chicken", price: "$9.99" },
      { name: "Spicy Crispy Chicken", price: "$10.49" },
      { name: "Grilled Chicken", price: "$10.49" },
      { name: "Veggie Burger", price: "$10.99", note: "Beyond Meat" },
    ],
  },
  {
    id: "sides-addons",
    label: "Sides & Add-ons",
    footerNote: "Add-ons — Make any burger your own",
    items: [
      { name: "Regular Fries", price: "$6.49" },
      { name: "Large Fries", price: "$7.99" },
      { name: "Onion Rings", price: "$7.49" },
      { name: "Poutine", price: "$7.99" },
      { name: "Extra Cheese", price: "$1.00" },
      { name: "Grilled Onions", price: "$0.70" },
      { name: "Mushrooms", price: "$1.00" },
      { name: "Jalapenos", price: "$0.70" },
      { name: "Fried Onion Ring", price: "$1.00" },
      { name: "Beef Bacon", price: "$1.95" },
      { name: "Fried Egg", price: "$1.95" },
      { name: "Gravy", price: "$1.50" },
      { name: "Extra Beef Patty", price: "$5.50" },
      { name: "Gluten-Free Bun", price: "$2.50" },
    ],
  },
  {
    id: "tenders-bowls",
    label: "Tenders & Bowls",
    items: [
      { name: "Chicken Tenders & Fries", price: "$11.99", note: "Add 1 pc tender for $3.00" },
      { name: "Chicken Nuggets & Fries", price: "$5.99", note: "Kids Menu" },
      {
        name: "Loaded Chicken Bowl",
        price: "$13.99",
        note: "House-cut fries loaded with cheese, gravy & signature sauces.",
      },
      {
        name: "Loaded Smashed Beef Bowl",
        price: "$15.49",
        note: "House-cut fries loaded with cheese, gravy & signature sauces.",
      },
    ],
  },
  {
    id: "drinks-desserts",
    label: "Drinks & Desserts",
    items: [
      { name: "Canned Drink", price: "$1.99" },
      { name: "Bottled Drink", price: "$3.25" },
      { name: "Bottled Water", price: "$1.99" },
      { name: "Cheesecake", price: "$5.50", note: "Classic · Strawberry · Chocolate" },
      { name: "Chocolate Mousse Cake", price: "$6.00" },
    ],
  },
];

export const menuBoards = [
  {
    title: "Smash Burgers",
    image: "/images/menu-board-smash.jpg",
    alt: "Bun & Patty smash burgers menu board with prices, sides, add-ons and the free drink combo deal",
  },
  {
    title: "Chicken & Veggie",
    image: "/images/menu-board-chicken.jpg",
    alt: "Bun & Patty chicken and veggie burgers menu board with prices, sides, add-ons and the free drink combo deal",
  },
  {
    title: "Tenders, Bowls & More",
    image: "/images/menu-board-bowls.jpg",
    alt: "Bun & Patty tenders, loaded bowls, drinks and desserts menu board with prices",
  },
];

export const galleryImages = [
  {
    label: "The Dining Room",
    image: "/images/gallery-dining.jpg",
    alt: "Dining area with a long wooden table, black chairs and the green Bun & Patty wall",
    className: "gal-tall",
  },
  {
    label: "The Counter",
    image: "/images/gallery-counter.jpg",
    alt: "Order counter with digital menu boards above the kitchen",
    className: "gal-wide",
  },
  {
    label: "The Mural Wall",
    image: "/images/gallery-mural.jpg",
    alt: "Bun & Patty mural wall — smash burgers, chicken burgers, house-cut fries — with bar stools",
    className: "gal-tall",
  },
  {
    label: "Double Cheeseburger & Fries",
    image: "/images/gallery-double.jpg",
    alt: "Steaming double cheeseburger with house-cut fries on a wooden board",
    className: "gal-wide",
  },
  {
    label: "The Green Wall",
    image: "/images/gallery-green-wall.jpg",
    alt: "Green Bun & Patty logo wall with bench seating by the entrance",
    className: "gal-tall",
  },
  {
    label: "Crispy Chicken, Fried to Order",
    image: "/images/gallery-crispy.jpg",
    alt: "Crispy chicken burger with lettuce and sauce, served hot",
    className: "gal-wide",
  },
];
