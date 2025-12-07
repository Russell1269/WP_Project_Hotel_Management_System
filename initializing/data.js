const mysql = require("mysql2");

const values = [
  [
    1,
    "Sea Breeze Resort",
    "Beachfront hotel with ocean view rooms.",
    3200,
    "Cox’s Bazar",
    "Bangladesh",
  ],
  [
    2,
    "Hilltop Retreat",
    "Quiet hill cottage surrounded by nature.",
    2800,
    "Bandarban",
    "Bangladesh",
  ],
  [
    3,
    "City Light Hotel",
    "Modern hotel in the center of the city.",
    4000,
    "Dhaka",
    "Bangladesh",
  ],
  [
    4,
    "Golden Sun Villa",
    "Luxurious villa with rooftop pool.",
    6500,
    "Chattogram",
    "Bangladesh",
  ],
  [
    5,
    "Palm View Lodge",
    "Affordable lodge near local market.",
    1500,
    "Sylhet",
    "Bangladesh",
  ],
  [
    6,
    "Lakeside Paradise",
    "Peaceful resort beside the lake.",
    2700,
    "Rangamati",
    "Bangladesh",
  ],
  [
    7,
    "Green Leaf Cottage",
    "Eco-friendly cottage with garden view.",
    1900,
    "Khagrachhari",
    "Bangladesh",
  ],
  [
    8,
    "Moonlight Inn",
    "Romantic stay with balcony views.",
    3500,
    "Kuakata",
    "Bangladesh",
  ],
  [
    9,
    "Royal Heritage Hotel",
    "Classic hotel with elegant design.",
    5500,
    "Dhaka",
    "Bangladesh",
  ],
  [
    10,
    "Blue Lagoon Resort",
    "Premium resort with beach access.",
    7200,
    "Cox’s Bazar",
    "Bangladesh",
  ],
  [
    11,
    "Sunrise Guest House",
    "Comfortable guest house for families.",
    1700,
    "Barishal",
    "Bangladesh",
  ],
  [
    12,
    "Forest Whisper Lodge",
    "Stay close to wildlife and forest trails.",
    2100,
    "Sreemangal",
    "Bangladesh",
  ],
  [
    13,
    "Luxury Crown Suites",
    "Top-rated luxury hotel with full amenities.",
    8200,
    "Dhaka",
    "Bangladesh",
  ],
  [
    14,
    "Tranquil Bay Hotel",
    "Quiet bay-side rooms with sunset view.",
    3000,
    "Chandpur",
    "Bangladesh",
  ],
  [
    15,
    "Maple Comfort Inn",
    "Cozy place for business travelers.",
    2600,
    "Gazipur",
    "Bangladesh",
  ],
  [
    16,
    "Riverside Holiday Home",
    "Beautiful river view with open terrace.",
    2900,
    "Mymensingh",
    "Bangladesh",
  ],
  [
    17,
    "Coconut Grove Resort",
    "Tropical resort with private cottages.",
    6000,
    "Kuakata",
    "Bangladesh",
  ],
  [
    18,
    "Skyline Tower Hotel",
    "High-rise luxury rooms with city view.",
    7300,
    "Dhaka",
    "Bangladesh",
  ],
  [
    19,
    "Evergreen Eco Resort",
    "Nature-friendly resort with organic food.",
    2500,
    "Sylhet",
    "Bangladesh",
  ],
  [
    20,
    "Sand Dune Motel",
    "Low-budget motel for travelers.",
    1300,
    "Rajshahi",
    "Bangladesh",
  ],
  [
    21,
    "Pearl Horizon Villa",
    "Private villa perfect for couples.",
    5200,
    "Chattogram",
    "Bangladesh",
  ],
  [
    22,
    "Coral Reef Stay",
    "Colorful rooms inspired by marine life.",
    3400,
    "Cox’s Bazar",
    "Bangladesh",
  ],
  [
    23,
    "Maple Stone Cottage",
    "Stone-built cottage with fireplace.",
    3100,
    "Bandarban",
    "Bangladesh",
  ],
  [
    24,
    "Azure Sky Apartments",
    "Fully furnished apartments for rent.",
    4500,
    "Dhaka",
    "Bangladesh",
  ],
  [
    25,
    "Lotus Bloom Guesthouse",
    "Traditional house with homestyle meals.",
    1800,
    "Bogura",
    "Bangladesh",
  ],
  [
    26,
    "Harbor View Suites",
    "Rooms overlooking the river harbor.",
    3900,
    "Khulna",
    "Bangladesh",
  ],
  [
    27,
    "Orchid Holiday Hotel",
    "Premium rooms with spa facilities.",
    5800,
    "Sylhet",
    "Bangladesh",
  ],
  [
    28,
    "Golden Bridge Inn",
    "Close to tourist spots and shopping.",
    2400,
    "Rangpur",
    "Bangladesh",
  ],
  [
    29,
    "Amber Bay Resort",
    "Beachside huts perfect for relaxation.",
    3600,
    "Cox’s Bazar",
    "Bangladesh",
  ],
  [
    30,
    "SkyGarden Residence",
    "High-end residence with rooftop garden.",
    5000,
    "Dhaka",
    "Bangladesh",
  ],
];

const connection = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "54367bkasH@*",
  database: "maselion",
  port: 3306,
});

const q1 =
  "INSERT INTO listing(id, title, description, price, location, country) VALUES ?";
const q = "DELETE FROM listing";

try {
  connection.query(q);
  connection.query(q1, [values], (err, result) => {
    if (err) {
      throw err;
    }
    console.log(result);
  });
} catch (err) {
  console.log(err);
}
