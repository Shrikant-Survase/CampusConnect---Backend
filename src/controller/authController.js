import bcrypt from "bcryptjs";
import { prisma } from "../config/db.js";
import generateToken from "../utils/generateToken.js";

const SignUp = async(req,res) =>
{
    const body = req.body;
    const { name, email, password } = body;
    if(!name || !email || !password)
    {
        return res.status(400).json({message:"All fields are required"})
    }
    const userExists = await prisma.user.findUnique({
        where:{email}
    })
    if(userExists)
    {
        return res.status(400).json({message:"User already exists"})
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data:{name, email, password:hashedPassword}
    })
    res.status(201).json({
        status: 'success',
        data: {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        },
        message: "User created successfully"
    })
}

const SignIn = async(req,res) =>
{
    const body = req.body;
    const { email, password } = body;
    if(!email || !password)
    {
        return res.status(400).json({
            status: 'error',
            message: "All fields are required"
        })
    }
    const user = await prisma.user.findUnique({
        where:{email}
    })
    if(!user)
    {
        return res.status(400).json({message:"User not found"})
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if(!isPasswordCorrect)
    {
        return res.status(400).json({message:"Invalid password"})
    }
    const token = generateToken(user.id,res);
    res.status(200).json({
        status: 'success',
        data: {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        },
        token: token,
        message: "User logged in successfully"
    })
  
}
const logout = async(req,res) =>
{
    res.cookie("jwt", "", {
        httpOnly: true,
        expires: new Date(0),
        sameSite: "strict",
    })
    res.status(200).json({
        status: 'success',
        message: "User logged out successfully"
    })
}

export { SignUp, SignIn, logout };