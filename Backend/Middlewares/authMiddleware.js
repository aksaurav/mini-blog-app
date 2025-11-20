import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
import User from "../Models/userModel.js";

const protect = async (req, res, next) => {
  let token;

  try {
    // Check if the request has na authorization header starting with Bearer
    if (
      req.headers.authorization &&
      req.headers.authorization.startWith(`Bearer`)
    ) {
      // Get the token from header
      token = req.headers.authorization.split(" ")[1];

      // verify the token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find the user by ID and attach it to req.user
      req.user = await User.findById(decoded.id).select("-password");

      next();
    } else {
      res.status(401).json({ message: `Not authorized, token failed` });
    }
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: `Not authorized, token failed` });
  }
};

export default protect;
