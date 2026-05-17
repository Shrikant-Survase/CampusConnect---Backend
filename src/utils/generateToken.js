import jwt from "jsonwebtoken";

const generateToken = (userId,res) =>
{
    const payload ={id:userId}
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRATION || "1h" });
    res.cookie("jwt", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV !== "development",
        maxAge: 1000 * 60 * 60,
        sameSite: "strict",
    })
    return token;
}

export default generateToken;