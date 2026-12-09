import bcrypt from "bcryptjs";
import User from "../models/User.js";
import AppError from "../utils/AppError.js";
import { generateToken } from "../utils/jwt.js";
import { success } from "zod";

const formatUser = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
});

//POST /api/auth/register
export const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({ email }).select("+passwordHash");

        if (existingUser) {
            throw new AppError("Email already registered", 409);
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const user = await User.create({
            name, email, passwordHash,
        });

        const token = generateToken(user._id);
        res.status(201).json({
            success: true,
            message: "Registration Successful",
            data: {
                user: formatUser(user),
                token,
            },
        });
    } catch (error) {
        next(error);
    }
};


//POST /api/auth/login
export const login = async (req, res, next) => {
    try{
        const {email, password} = req.body;

        const user = await User.findOne({email}).select("+passwordHash");

        if(!user){
            throw new AppError("Invalid email or password", 401);
        }

        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

        if(!isPasswordValid){
            throw new AppError("Invalid email or password", 401);
        }

        const token = generateToken(user._id);

        res.status(200).json({
            success: true,
            message: "Login succesful",
            data: {
                user: formatUser(user),
                token,
            },
        });
    }catch(error){
        next(error);
    }
};


//GET /api/auth/me
export const getMe = (req, res) => {
    res.status(200).json({
        success: true,
        data: {
            user: formatUser(req.user),
        },
    });
};