const router = require("express").Router();
const User = require("../models/user");
const Book = require("../models/book");
const { authenticateToken } = require("./userAuth");


// ================== 🔥 SEARCH BOOKS ==================
router.get("/", async (req, res) => {
  try {
    const search = req.query.search || "";

    const books = await Book.find({
      $or: [
        { title: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } }
      ]
    });

    return res.json(books);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error fetching books" });
  }
});


// ================== ADD BOOK (ADMIN) ==================
router.post("/add-book", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    const { url, title, author, price, desc, language } = req.body;

    if (!url || !title || !author || !price || !desc || !language) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const book = new Book({ url, title, author, price, desc, language });
    await book.save();

    res.status(201).json({ message: "Book added successfully", book });
  } catch (error) {
    console.error("Error adding book:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});


// ================== UPDATE BOOK ==================
router.put("/update-book", authenticateToken, async (req, res) => {
  try {
    const { bookid } = req.headers;

    await Book.findByIdAndUpdate(bookid, {
      url: req.body.url,
      title: req.body.title,
      author: req.body.author,
      price: req.body.price,
      desc: req.body.desc,
      language: req.body.language,
    });

    return res.status(200).json({
      message: "Book Updated successfully!",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "An error occurred" });
  }
});


// ================== DELETE BOOK ==================
router.delete("/delete-book", authenticateToken, async (req, res) => {
  try {
    const { bookid } = req.headers;

    await Book.findByIdAndDelete(bookid);

    return res.status(200).json({
      message: "Book deleted successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "An error occurred" });
  }
});


// ================== GET ALL BOOKS ==================
router.get("/get-books", async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });

    return res.json({
      status: "Success",
      data: books,
    });
  } catch (error) {
    console.error("Error fetching books:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});


// ================== RECENT BOOKS ==================
router.get("/get-recent-books", async (req, res) => {
  try {
    const books = await Book.find().sort({ _id: -1 }).limit(4);

    return res.json({
      status: "Success",
      data: books,
    });
  } catch (error) {
    console.error("Error fetching recent books:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});


// ================== GET BOOK BY ID ==================
router.get("/get-book-by-id/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    return res.json({
      status: "Success",
      data: book,
    });
  } catch (error) {
    console.error("Error fetching book by ID:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});


module.exports = router;