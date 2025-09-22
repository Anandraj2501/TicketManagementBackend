import { User } from "../models/user.model.js"; // Adjust path as needed
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const generateToken = async(userId) =>{
    try {
        const user = await User.findById(userId)
        const accessToken = user.generateAccessToken()

        return accessToken

    } catch (error) {
        throw new APiError(500, "Something went wrong while generating access token")
    }
}


const signup = async (req, res) => { 
    try {
        const { firstName, lastName, email, password, phoneNumber, communicationType } = req.body;

        // Validate required fields
        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({ message: "First name, last name, email, and password are required" });
        };


        // basic check
        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ message: "User already exists" });

        // explicitly set role = customer (don't trust incoming role)
        const user = await User.create({
            firstName,
            lastName,
            email,
            password, // pre-save hashes it
            phoneNumber,
            communicationType,
            role: "customer",
        });

        const token = await generateToken(user._id);

        res.status(201).json({
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role,
            },
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }

};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate email and password
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid password" });
        }

        const token = jwt.sign(
            {
                _id: user._id,
                email: user.email,
                firstName: user.firstName
            },
            process.env.ACCESS_TOKEN_SECRET,
            {
                expiresIn: process.env.ACCESS_TOKEN_EXPIRY
            }
        )

        // Authentication successful
        res.status(201).json({
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        // consoleerror("Error in login:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};





export { signup, login };
