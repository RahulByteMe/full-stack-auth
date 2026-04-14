
import mongoose from "mongoose";
import User from "@/models/userModels";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import connectDB from "@/dbConfig/dbConfig";
import Jwt from "jsonwebtoken";


export  async function POST(request){
    try {
        await connectDB();
        const {  email, password } = await request.json();

        const user= await User.findOne({email});
        if (!user){
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
       }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

    

    // prepare token data
    const tokenData={
        id:user._id,
        email:user.email,
        username:user.username, 

    }
    // generated token using user data and secret key
    const token=await Jwt.sign(tokenData,process.env.SECRET_TOKEN,{expiresIn:"1d"});
    
    const response = NextResponse.json({ message: "Login successful", success: true } );
    
    // set token in httpOnly cookie
    response.cookies.set("token",token,{httpOnly:true});
    return response;
    } catch (error) {
        
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });      
    }

}
