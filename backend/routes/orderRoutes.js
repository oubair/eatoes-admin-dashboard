const express = require("express");
const router = express.Router();

// STATIC MENU MAP (same names as menu)
const menuMap = {
  "1": { _id: "1", name: "Paneer Butter Masala" },
  "2": { _id: "2", name: "Veg Biryani" },
  "3": { _id: "3", name: "Masala Dosa" },
  "4": { _id: "4", name: "Gulab Jamun" },
};

// STATIC ORDERS
let orders = [
  {
    _id: "ORD1",
    orderNumber: "ORD001",
    status: "Pending",
    customerName: "Table Guest",
    items: [
      {
        menuItem: menuMap["1"],
        quantity: 2,
        price: 250,
      },
    ],
  },
  {
    _id: "ORD2",
    orderNumber: "ORD002",
    status: "Preparing",
    customerName: "Table 3",
    items: [
      {
        menuItem: menuMap["2"],
        quantity: 1,
        price: 220,
      },
      {
        menuItem: menuMap["4"],
        quantity: 2,
        price: 90,
      },
    ],
  },
  {
    _id: "ORD3",
    orderNumber: "ORD003",
    status: "Delivered",
    customerName: "Online Order",
    items: [
      {
        menuItem: menuMap["3"],
        quantity: 3,
        price: 120,
      },
    ],
  },
];

// GET orders
router.get("/", (req, res) => {
  res.json(orders);
});

// UPDATE order status (UI demo)
router.patch("/:id/status", (req, res) => {
  const { status } = req.body;
  orders = orders.map(order =>
    order._id === req.params.id ? { ...order, status } : order
  );
  res.json({ success: true });
});

module.exports = router;
