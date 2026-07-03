const products = [
  {
    id: 1,
    name: "Men's Cotton Shirt",
    category: "Men",
    type: "Shirt",
    section: "best-selling",
    price: 799,
    mrp: 1499,
    discount: "47% OFF",
    rating: 4.5,
    reviews: 128,
    stock: true,

    img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",

    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
    ],

    colors: ["white", "black", "blue"],

    sizes: ["S", "M", "L", "XL"],

    description:
      "Premium cotton shirt suitable for office and casual wear. Soft fabric and breathable design.",

    specifications: {
      fabric: "Cotton",
      sleeve: "Full Sleeve",
      fit: "Regular Fit",
      pattern: "Solid",
      care: "Machine Wash"
    }
  },

  {
    id: 2,
    name: "Women's Saree",
    category: "Sarees",
    type: "Saree",
    section: "best-selling",
    price: 1299,
    mrp: 2499,
    discount: "48% OFF",
    rating: 4.7,
    reviews: 250,
    stock: true,

    img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c",

    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
      "https://images.unsplash.com/photo-1583391733981-849c6a5f5f1e"
    ],

    colors: ["purple", "red", "green"],

    sizes: ["Free Size"],

    description:
      "Beautiful saree with premium fabric and elegant design suitable for weddings and festive occasions.",

    specifications: {
      fabric: "Silk Blend",
      work: "Zari Work",
      length: "5.5 Meter",
      blouse: "Included",
      care: "Dry Clean"
    }
  },

  {
    id: 3,
    name: "Blue Denim Jeans",
    category: "Men",
    type:"Jeans",
    section: "best-selling",
    price: 1499,
    mrp: 2499,
    discount: "40% OFF",
    rating: 4.6,
    reviews: 174,
    stock: true,

    img: "https://images.unsplash.com/photo-1542272604-787c3835535d",

    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a",
      "https://images.unsplash.com/photo-1506629905607-d9b1c4b1d4e8"
    ],

    colors: ["blue", "black"],

    sizes: ["30", "32", "34", "36"],

    description:
      "Comfortable slim fit denim jeans perfect for everyday wear.",

    specifications: {
      fabric: "Denim",
      fit: "Slim Fit",
      rise: "Mid Rise",
      pattern: "Solid",
      care: "Machine Wash"
    }
  },
  {
  id: 4,
  name: "Casual Round Neck T-Shirt",
  category: "Men",
  type: "T-Shirt",
  section: "best-selling",
  price: 699,
  mrp: 1299,
  discount: "46% OFF",
  rating: 4.4,
  reviews: 145,
  stock: true,

  img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",

  images: [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
  ],

  colors: ["black", "white", "gray"],
  sizes: ["S", "M", "L", "XL"],

  description: "Comfortable round neck t-shirt perfect for casual daily wear.",

  specifications: {
    fabric: "Cotton",
    fit: "Regular Fit",
    pattern: "Solid",
    sleeve: "Half Sleeve",
    care: "Machine Wash"
  }
},
{
  id: 5,
  name: "Formal Office Shirt",
  category: "Men",
  type: "Shirt",
  section: "best-selling",
  price: 1199,
  mrp: 2199,
  discount: "45% OFF",
  rating: 4.5,
  reviews: 120,
  stock: true,

  img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c",

  images: [
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c"
  ],

  colors: ["white", "blue"],
  sizes: ["M", "L", "XL"],

  description: "Elegant formal shirt ideal for office and professional meetings.",

  specifications: {
    fabric: "Cotton Blend",
    fit: "Slim Fit",
    pattern: "Solid",
    sleeve: "Full Sleeve",
    care: "Machine Wash"
  }
},
{
  id: 6,
  name: "Men Cargo Pants",
  category: "Men",
  type: "Pants",
  section: "trending",
  price: 1499,
  mrp: 2499,
  discount: "40% OFF",
  rating: 4.3,
  reviews: 88,
  stock: true,

  img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a",

  images: [
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a"
  ],

  colors: ["black", "olive"],
  sizes: ["30", "32", "34", "36"],

  description: "Stylish cargo pants with multiple pockets and premium comfort.",

  specifications: {
    fabric: "Cotton",
    fit: "Regular Fit",
    pattern: "Solid",
    rise: "Mid Rise",
    care: "Machine Wash"
  }
},
{
  id: 7,
  name: "Women's Printed Kurti",
  category: "Women",
  type: "Kurti",
  section: "trending",
  price: 999,
  mrp: 1899,
  discount: "47% OFF",
  rating: 4.6,
  reviews: 200,
  stock: true,

  img: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03",

  images: [
    "https://images.unsplash.com/photo-1581044777550-4cfa60707c03"
  ],

  colors: ["pink", "yellow"],
  sizes: ["S", "M", "L", "XL"],

  description: "Beautiful printed kurti for festive and casual occasions.",

  specifications: {
    fabric: "Rayon",
    fit: "Regular Fit",
    pattern: "Printed",
    sleeve: "3/4 Sleeve",
    care: "Hand Wash"
  }
},
{
  id: 8,
  name: "Women Stylish Top",
  category: "Women",
  type: "Top",
  section: "trending",
  price: 799,
  mrp: 1499,
  discount: "47% OFF",
  rating: 4.2,
  reviews: 94,
  stock: true,

  img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c",

  images: [
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c"
  ],

  colors: ["white", "black"],
  sizes: ["S", "M", "L"],

  description: "Stylish top designed for modern everyday fashion.",

  specifications: {
    fabric: "Polyester",
    fit: "Regular Fit",
    pattern: "Solid",
    sleeve: "Half Sleeve",
    care: "Machine Wash"
  }
},
{
  id: 9,
  name: "Slim Fit Denim Jeans",
  category: "Men",
  type: "Jeans",
  section: "trending",
  price: 1699,
  mrp: 2899,
  discount: "41% OFF",
  rating: 4.5,
  reviews: 132,
  stock: true,

  img: "https://images.unsplash.com/photo-1542272604-787c3835535d",

  images: [
    "https://images.unsplash.com/photo-1542272604-787c3835535d",
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a"
  ],

  colors: ["blue", "black"],
  sizes: ["30", "32", "34", "36"],

  description: "Premium slim-fit denim jeans for everyday comfort.",

  specifications: {
    fabric: "Denim",
    fit: "Slim Fit",
    rise: "Mid Rise",
    pattern: "Solid",
    care: "Machine Wash"
  }
},
{
  id: 10,
  name: "Classic Polo T-Shirt",
  category: "Men",
  type: "T-Shirt",
  section: "new-arrival",
  price: 899,
  mrp: 1599,
  discount: "44% OFF",
  rating: 4.4,
  reviews: 89,
  stock: true,

  img: "https://images.unsplash.com/photo-1581655353564-df123a1eb820",

  images: [
    "https://images.unsplash.com/photo-1581655353564-df123a1eb820"
  ],

  colors: ["navy", "white"],
  sizes: ["S", "M", "L", "XL"],

  description: "Smart casual polo t-shirt with soft premium fabric.",

  specifications: {
    fabric: "Cotton",
    fit: "Regular Fit",
    pattern: "Solid",
    sleeve: "Half Sleeve",
    care: "Machine Wash"
  }
},
{
  id: 11,
  name: "Premium Silk Saree",
  category: "Women",
  type: "Saree",
  section: "best-selling",
  price: 3499,
  mrp: 5999,
  discount: "42% OFF",
  rating: 4.8,
  reviews: 245,
  stock: true,

  img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c",

  images: [
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c"
  ],

  colors: ["red", "gold"],
  sizes: ["Free Size"],

  description: "Elegant silk saree designed for weddings and festive occasions.",

  specifications: {
    fabric: "Silk",
    fit: "Free Size",
    pattern: "Woven",
    occasion: "Festive",
    care: "Dry Clean"
  }
},
{
  id: 12,
  name: "Designer Party Saree",
  category: "Women",
  type: "Saree",
  section: "trending",
  price: 2799,
  mrp: 4999,
  discount: "44% OFF",
  rating: 4.7,
  reviews: 180,
  stock: true,

  img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",

  images: [
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b"
  ],

  colors: ["purple", "maroon"],
  sizes: ["Free Size"],

  description: "Beautiful designer saree perfect for party and festive wear.",

  specifications: {
    fabric: "Georgette",
    fit: "Free Size",
    pattern: "Embroidered",
    occasion: "Party",
    care: "Dry Clean"
  }
},
{
  id: 13,
  name: "Women's Casual Kurti",
  category: "Women",
  type: "Kurti",
  section: "new-arrival",
  price: 899,
  mrp: 1599,
  discount: "44% OFF",
  rating: 4.4,
  reviews: 99,
  stock: true,

  img: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03",

  images: [
    "https://images.unsplash.com/photo-1581044777550-4cfa60707c03"
  ],

  colors: ["yellow", "pink"],
  sizes: ["S", "M", "L"],

  description: "Comfortable casual kurti for daily and festive wear.",

  specifications: {
    fabric: "Rayon",
    fit: "Regular Fit",
    pattern: "Printed",
    sleeve: "3/4 Sleeve",
    care: "Hand Wash"
  }
},
{
  id: 14,
  name: "Women's Ethnic Lehenga",
  category: "Women",
  type: "Lehenga",
  section: "best-selling",
  price: 4999,
  mrp: 8999,
  discount: "44% OFF",
  rating: 4.9,
  reviews: 155,
  stock: true,

  img: "https://images.unsplash.com/photo-1583391733981-849c6a5f5f1e",

  images: [
    "https://images.unsplash.com/photo-1583391733981-849c6a5f5f1e"
  ],

  colors: ["red", "maroon"],
  sizes: ["M", "L", "XL"],

  description: "Premium lehenga crafted for weddings and celebrations.",

  specifications: {
    fabric: "Silk Blend",
    fit: "Regular Fit",
    pattern: "Embroidered",
    occasion: "Wedding",
    care: "Dry Clean"
  }
},
{
  id: 15,
  name: "Kids Printed Hoodie",
  category: "Kids",
  type: "Hoodie",
  section: "new-arrival",
  price: 999,
  mrp: 1699,
  discount: "41% OFF",
  rating: 4.3,
  reviews: 64,
  stock: true,

  img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea",

  images: [
    "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea"
  ],

  colors: ["blue", "black"],
  sizes: ["4Y", "6Y", "8Y"],

  description: "Warm and comfortable hoodie for kids.",

  specifications: {
    fabric: "Cotton Blend",
    fit: "Regular Fit",
    pattern: "Printed",
    sleeve: "Full Sleeve",
    care: "Machine Wash"
  }
},
{
  id: 16,
  name: "Kids Cartoon T-Shirt",
  category: "Kids",
  type: "T-Shirt",
  section: "best-selling",
  price: 499,
  mrp: 899,
  discount: "44% OFF",
  rating: 4.4,
  reviews: 72,
  stock: true,

  img: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef",

  images: [
    "https://images.unsplash.com/photo-1519345182560-3f2917c472ef"
  ],

  colors: ["yellow", "blue"],
  sizes: ["4Y", "6Y", "8Y"],

  description: "Cute cartoon printed t-shirt for kids with soft cotton fabric.",

  specifications: {
    fabric: "Cotton",
    fit: "Regular Fit",
    pattern: "Printed",
    sleeve: "Half Sleeve",
    care: "Machine Wash"
  }
},
{
  id: 17,
  name: "Kids Denim Jeans",
  category: "Kids",
  type: "Jeans",
  section: "trending",
  price: 899,
  mrp: 1499,
  discount: "40% OFF",
  rating: 4.3,
  reviews: 55,
  stock: true,

  img: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4",

  images: [
    "https://images.unsplash.com/photo-1503919545889-aef636e10ad4"
  ],

  colors: ["blue", "black"],
  sizes: ["4Y", "6Y", "8Y"],

  description: "Comfortable stretchable denim jeans for active kids.",

  specifications: {
    fabric: "Denim",
    fit: "Slim Fit",
    pattern: "Solid",
    rise: "Mid Rise",
    care: "Machine Wash"
  }
},
{
  id: 18,
  name: "Kids Winter Jacket",
  category: "Kids",
  type: "Jacket",
  section: "new-arrival",
  price: 1499,
  mrp: 2499,
  discount: "40% OFF",
  rating: 4.6,
  reviews: 48,
  stock: true,

  img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518",

  images: [
    "https://images.unsplash.com/photo-1521572267360-ee0c2909d518"
  ],

  colors: ["red", "navy"],
  sizes: ["4Y", "6Y", "8Y"],

  description: "Warm winter jacket to keep kids cozy during cold weather.",

  specifications: {
    fabric: "Polyester",
    fit: "Regular Fit",
    pattern: "Solid",
    sleeve: "Full Sleeve",
    care: "Machine Wash"
  }
},
{
  id: 19,
  name: "Girls Party Dress",
  category: "Kids",
  type: "Dress",
  section: "best-selling",
  price: 1299,
  mrp: 2199,
  discount: "41% OFF",
  rating: 4.7,
  reviews: 90,
  stock: true,

  img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",

  images: [
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"
  ],

  colors: ["pink", "purple"],
  sizes: ["4Y", "6Y", "8Y"],

  description: "Stylish party dress designed for special occasions.",

  specifications: {
    fabric: "Net",
    fit: "Regular Fit",
    pattern: "Embroidered",
    sleeve: "Sleeveless",
    care: "Hand Wash"
  }
},
{
  id: 20,
  name: "Kids School Shirt",
  category: "Kids",
  type: "Shirt",
  section: "trending",
  price: 599,
  mrp: 999,
  discount: "40% OFF",
  rating: 4.2,
  reviews: 44,
  stock: true,

  img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",

  images: [
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
  ],

  colors: ["white", "blue"],
  sizes: ["4Y", "6Y", "8Y"],

  description: "Comfortable school shirt with breathable fabric.",

  specifications: {
    fabric: "Cotton Blend",
    fit: "Regular Fit",
    pattern: "Solid",
    sleeve: "Half Sleeve",
    care: "Machine Wash"
  }
},
{
  id: 21,
  name: "Kids Sports Tracksuit",
  category: "Kids",
  type: "Tracksuit",
  section: "new-arrival",
  price: 1599,
  mrp: 2799,
  discount: "43% OFF",
  rating: 4.5,
  reviews: 66,
  stock: true,

  img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea",

  images: [
    "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea"
  ],

  colors: ["black", "blue"],
  sizes: ["4Y", "6Y", "8Y"],

  description: "Comfortable sports tracksuit perfect for active kids.",

  specifications: {
    fabric: "Polyester Blend",
    fit: "Regular Fit",
    pattern: "Solid",
    sleeve: "Full Sleeve",
    care: "Machine Wash"
  }
}
];

export default products;