const jwt = require("jsonwebtoken");
const User = require("../models/User");
const bcrypt = require("bcrypt");

// ================= Register User =================
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        // Check if email already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered."
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save user
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            success: true,
            message: "User Registered Successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ================= Login User =================
const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password are required."
            });
        }

        // Find user
        const existingUser = await User.findOne({ email });

        // User not found
        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: "User not found. Please register first."
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            existingUser.password
        );

        // Wrong password
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }


 //  Generate JWT Token
 const token = jwt.sign(
     { id: existingUser._id },
     process.env.JWT_SECRET,
     { expiresIn: "7d" }
  );

//  Send response
res.status(200).json({
    success: true,
    message: "Login Successful",
    token,
    user: {
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email
    }
});

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    registerUser,
    loginUser
};