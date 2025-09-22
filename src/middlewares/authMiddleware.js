// middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

// Protect routes - verify JWT
export const protect = async (req, res, next) => {
  let token;
  try {
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "User not found" });
      }

      return next();
    }
    return res.status(401).json({ message: "Not authorized, no token" });
  } catch (err) {
    console.error(err);
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};

// Check if user is admin
export const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  } else {
    return res.status(403).json({ message: "Access denied: Admins only" });
  }
};

export const isAgent = (req, res, next) => {
  if (req.user && (req.user.role === "agent" || req.user.role === "admin" || req.user.role === "supervisor")) {
    return next();  
  } else {
    return res.status(403).json({ message: "Access denied: Agents only" });
  }
};

export const isSupervisor = (req, res, next) => {
  if (req.user && (req.user.role === "supervisor" || req.user.role === "admin")) {
    return next();  
  } else {
    return res.status(403).json({ message: "Access denied: Supervisors only" });
  }
};
