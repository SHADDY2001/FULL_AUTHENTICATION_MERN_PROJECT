// const jwt = require("jsonwebtoken");

// const generateToken = async (userId, email) => {
//   try {
//     // Sign the JWT token
//     const token = await jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"7days"})
//     return token;

//   } catch (err) {
//     console.error("JWT Token Error:", err.message);
//     throw new Error("Failed to generate JWT token");
//   }
// };

// // ✅ Export the function
// module.exports = generateToken;



const jwt = require("jsonwebtoken");

const generateToken = (userId) => {
  try {
    const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
    return token;
  } catch (err) {
    console.error("JWT Token Error:", err.message);
    throw new Error("Failed to generate JWT token");
  }
};

module.exports = generateToken;
