const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./conn/conn");

const user = require("./routes/user");
const Books = require("./routes/book");
const Favourite = require("./routes/Favourite");
const Cart = require("./routes/cart");
const Order = require("./routes/order");

const app = express();

const corsOptions = {
  origin: ["http://localhost:5173", "http://localhost:3000"],
  credentials: true,
};
app.use(cors(corsOptions));

app.use(express.json());

// Update the route mounting to include the resource name
app.use("/api/v1/user", user);
app.use("/api/v1/books", Books);
app.use("/api/v1/favourite", Favourite);
app.use("/api/v1/cart", Cart);
app.use("/api/v1/order", Order);

// ✅ Test API Route
app.get("/", (req, res) => {
  res.send("Hello from backend!");
});

// ✅ Start the Server
const PORT = process.env.PORT || 1000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
