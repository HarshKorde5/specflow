import jwt from "jsonwebtoken";

export const generateToken = (userId) => {
    return jwt.sign(
        {
            sub: userId.toString()
        },

        process.env.JWT_SECRET,

        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1d",
            algorithm: "HS256",
        }
    );
};


export const verifyToken = (token) => {
    return jwt.verify(
        token,
        process.env.JWT_SECRET,
        {
            algorithms: ["HS256"],
        }
    );
};

