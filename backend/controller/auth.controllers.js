// controller/auth.controllers.js
const generateToken = require("../config/token.js");
const User = require("../models/usermodel.js")
const bcrypt = require("bcryptjs")

// ==================== SIGNUP ====================
const signUp = async (req, res) => {
    try{
        const {firstname,lastname,email,password,username} = req.body

        if(!firstname || !lastname || !username || !email || !password){
            return res.status(400).json({message:"send all details"})
        }

        const existuser = await User.findOne({email})
        if(existuser){
            return res.status(400).json({message:"user do already exists"})
        }
        const hashedpassword = await bcrypt.hash(password,10)

        const user = await User.create({
            firstname,
            lastname,
            username,
            email,
            password: hashedpassword,
            
        })

        const token = generateToken(user._id)
        res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENVIRONMENT == "production",
            samesite:"strict",
            maxAge:7*24*60*60*1000
        })

        return res.status(201).json({user:
            firstname,
            lastname,
            username,
            email,
                
        })
        
    
    }catch(err){
         console.error("Signup Error:", err.message);
         return res.status(500).json({ message: "internal server error", error: err.message });
    }
  
};































// ==================== LOGIN ====================
const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ 1. Validate fields
    if (!email || !password) {
      return res.status(400).json({ message: "Please provide both email and password" });
    }

    // ✅ 2. Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // ✅ 3. Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // ✅ 4. Generate token
    const token = generateToken(user._id);

    // ✅ 5. Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENVIRONMENT === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // ✅ 6. Send success response
    return res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        firstname: user.firstname,
        lastname: user.lastname,
        username: user.username,
        email: user.email,
      },
    });

  } catch (err) {
    console.error("Login Error:", err.message);
    return res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};

























// ==================== LOGOUT ====================
const logout = async (req, res) => {
  try {
    // ✅ Clear the cookie
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENVIRONMENT === "production",
      sameSite: "strict",
    });

    return res.status(200).json({ message: "Logout successful" });
  } catch (err) {
    console.error("Logout Error:", err.message);
    return res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};


module.exports = { signUp, signIn, logout };
