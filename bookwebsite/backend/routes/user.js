// const router = require("express").Router();
// const User = require("../models/user");
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");
// const crypto = require("crypto");
// const { sendVerificationEmail } = require("../utils/emailService");
// const { authenticateToken } = require("../routes/userAuth");
// const { isVerified, isAdmin } = require("../middleware/auth");

// // Sign up
// router.post("/sign-up", async (req, res) => {
//   try {
//     const { username, email, password } = req.body;

//     if (!username || !email || !password) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     if (username.length < 4) {
//       return res.status(400).json({ message: "Username must be at least 4 characters" });
//     }

//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//       return res.status(400).json({ message: "Invalid email format" });
//     }

//     if (password.length <= 5) {
//       return res.status(400).json({ message: "Password must be longer than 5 characters" });
//     }

//     const existingUser = await User.findOne({ $or: [{ username }, { email }] });
//     if (existingUser) {
//       return res.status(400).json({ message: "Username or email already exists" });
//     }

//     const hashPass = await bcrypt.hash(password, 10);
//     const verificationToken = crypto.randomBytes(32).toString("hex");

//     const newUser = new User({
//       username,
//       email: email.toLowerCase(),
//       password: hashPass,
//       verificationToken,
//       verificationTokenExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
//       isVerified: false,
//     });

//     await newUser.save();
//     await sendVerificationEmail(email, verificationToken);

//     return res.status(201).json({
//       message: "Signup successful. Please check your email to verify your account.",
//       userId: newUser._id,
//     });

//   } catch (error) {
//     console.error("Signup error:", error);
//     return res.status(500).json({ message: "Internal server error", error: error.message });
//   }
// });

// // Email Verification
// router.get("/verify/:token", async (req, res) => {
//   try {
//     const { token } = req.params;

//     const user = await User.findOne({
//       verificationToken: token,
//       verificationTokenExpiry: { $gt: Date.now() },
//     });

//     if (!user) {
//       return res.status(400).json({ message: "Invalid or expired verification token." });
//     }

//     user.isVerified = true;
//     user.verificationToken = undefined;
//     user.verificationTokenExpiry = undefined;
//     await user.save();

//     console.log("User verified:", user);

//     return res.status(200).json({
//       message: "Email verified successfully! You can now log in.",
//       verified: true,
//     });
//   } catch (error) {
//     console.error("Verification error:", error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// });

// // Resend Verification Email
// router.post("/resend-verification", async (req, res) => {
//   try {
//     const { email } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     if (user.isVerified) {
//       return res.status(400).json({ message: "User already verified" });
//     }

//     user.verificationToken = crypto.randomBytes(32).toString("hex");
//     user.verificationTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);
//     await user.save();

//     await sendVerificationEmail(email, user.verificationToken);

//     return res.status(200).json({ message: "Verification email resent successfully" });
//   } catch (error) {
//     console.error("Resend verification error:", error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// });

// // Sign in with username
// router.post("/sign-in", async (req, res) => {
//   try {
//     const { username, password } = req.body;

//     const existingUser = await User.findOne({ username });
//     if (!existingUser || !(await bcrypt.compare(password, existingUser.password))) {
//       return res.status(400).json({ message: "Invalid credentials" });
//     }

//     if (!existingUser.isVerified) {
//       return res.status(403).json({ message: "Please verify your email before logging in" });
//     }

//     const token = jwt.sign({ id: existingUser._id, role: existingUser.role }, process.env.JWT_SECRET, {
//       expiresIn: "30d",
//     });

//     return res.status(200).json({
//       id: existingUser._id,
//       role: existingUser.role,
//       token,
//       isVerified: true,
//     });

//   } catch (error) {
//     console.error("Sign-in error:", error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// });

// // Sign in with email
// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ message: "Invalid email or password" });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(400).json({ message: "Invalid email or password" });
//     }

//     console.log("Login user:", user);

//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

//     return res.status(200).json({
//       message: "Login successful",
//       token,
//       isVerified: user.isVerified,
//     });
//   } catch (error) {
//     console.error("Login error:", error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// });

// // Get User Info
// router.get("/get-user-information", authenticateToken, async (req, res) => {
//   try {
//     const data = await User.findById(req.user.id).select("-password -__v").lean();
//     if (!data) return res.status(404).json({ message: "User not found" });
//     return res.status(200).json(data);
//   } catch (error) {
//     console.error("Get user info error:", error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// });

// // Protected Route
// router.get("/protected-route", authenticateToken, isVerified, (req, res) => {
//   return res.status(200).json({ message: "You accessed a protected route!" });
// });

// // Admin Route
// router.get("/admin-route", authenticateToken, isVerified, isAdmin, (req, res) => {
//   return res.status(200).json({ message: "You accessed an admin-only route!" });
// });

// module.exports = router;
const router = require("express").Router();
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Middleware (keep if you already have them)
const { authenticateToken } = require("../routes/userAuth");
const { isVerified, isAdmin } = require("../middleware/auth");


// ================= SIGN UP =================
router.post("/sign-up", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (username.length < 4) {
      return res.status(400).json({ message: "Username must be at least 4 characters" });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    if (password.length <= 5) {
      return res.status(400).json({ message: "Password must be longer than 5 characters" });
    }

    // Check existing user
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res.status(400).json({ message: "Username or email already exists" });
    }

    // Hash password
    const hashPass = await bcrypt.hash(password, 10);

    // Create user (NO email verification now)
    const newUser = new User({
      username,
      email: email.toLowerCase(),
      password: hashPass,
      isVerified: true, // ✅ auto verified
    });

    await newUser.save();

    return res.status(201).json({
      message: "Signup successful",
      userId: newUser._id,
    });

  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});


// ================= SIGN IN (USERNAME) =================
router.post("/sign-in", async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingUser = await User.findOne({ username });

    if (!existingUser || !(await bcrypt.compare(password, existingUser.password))) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // No email verification check

    const token = jwt.sign(
      { id: existingUser._id, role: existingUser.role },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    return res.status(200).json({
      id: existingUser._id,
      role: existingUser.role,
      token,
    });

  } catch (error) {
    console.error("Sign-in error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});


// ================= LOGIN (EMAIL) =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
    });

  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});


// ================= GET USER INFO =================
router.get("/get-user-information", authenticateToken, async (req, res) => {
  try {
    const data = await User.findById(req.user.id)
      .select("-password -__v")
      .lean();

    if (!data) return res.status(404).json({ message: "User not found" });

    return res.status(200).json(data);

  } catch (error) {
    console.error("Get user info error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});


// ================= PROTECTED ROUTE =================
router.get("/protected-route", authenticateToken, (req, res) => {
  return res.status(200).json({ message: "You accessed a protected route!" });
});


// ================= ADMIN ROUTE =================
router.get("/admin-route", authenticateToken, isAdmin, (req, res) => {
  return res.status(200).json({ message: "You accessed an admin-only route!" });
});


module.exports = router;