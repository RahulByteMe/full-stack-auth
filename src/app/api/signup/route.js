import mongoose from "mongoose";
import User from "@/models/userModels";
import bcrypt from "bcryptjs";
import { NextResponse,NextRequest } from "next/server";
import connectDB from "@/dbConfig/dbConfig";



export  async function POST(request){
    try {
        await connectDB();
        const { username, email, password } = await request.json();

        

        if (!username || !email || !password) {
            return NextResponse.json({ error: "All fields are required" }, { status: 400 });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ error: "Email already in use" }, { status: 400 });
        }

        const salt =await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser= new User({
            username,
            email,
            password:hashedPassword
        })
        const savedUser = await newUser.save();

        return NextResponse.json({ message: "User registered successfully", success: true, user: savedUser }, { status: 201 });

    } catch (error) {
        console.error("Error during signup:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });      
    }
}
