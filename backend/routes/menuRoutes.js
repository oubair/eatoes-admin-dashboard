const express = require("express");
const router = express.Router();

// STATIC DATA
const menuData = [
  {
    _id: "1",
    name: "Paneer Butter Masala",
    category: "Main Course",
    price: 250,
    ingredients: ["paneer", "butter", "tomato"],
    isAvailable: true,
  },
  {
    _id: "2",
    name: "Veg Biryani",
    category: "Main Course",
    price: 220,
    ingredients: ["rice", "vegetables", "spices"],
    isAvailable: true,
  },
  {
    _id: "3",
    name: "Masala Dosa",
    category: "Appetizer",
    price: 120,
    ingredients: ["rice", "potato"],
    isAvailable: false,
  },
  {
    _id: "4",
    name: "Gulab Jamun",
    category: "Dessert",
    price: 90,
    ingredients: ["milk", "sugar"],
    isAvailable: true,
  },
];

// GET menu
router.get("/", (req, res) => {
  res.json(menuData);
});

// SEARCH
router.get("/search", (req, res) => {
  const q = req.query.q.toLowerCase();
  const filtered = menuData.filter(
    item =>
      item.name.toLowerCase().includes(q) ||
      item.ingredients.some(i => i.toLowerCase().includes(q))
  );
  res.json(filtered);
});

router.patch("/:id/availability", (req, res) => {
  const item = menuData.find(i => i._id === req.params.id);

  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  item.isAvailable = !item.isAvailable;
  res.json(item);
});

module.exports = router;
