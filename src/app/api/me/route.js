import User from "@/models/userModels";
import jwt from "jsonwebtoken";
import { NextRequest } from "next/server";
import connectDB from "@/dbConfig/dbConfig";

export async function  GET(request){
     await connectDB();
    try{
        const token =request.cookies.get("token")?.value|| "";
        if(!token){
            return new Response(JSON.stringify({message:"Unauthorized"}),{status:401});
        }
        const decoded = jwt.verify(token, process.env.SECRET_TOKEN);
        const user = await User.findOne({ _id: decoded.id });

        return new Response(JSON.stringify({user}), {status: 200});

    }
    catch(error){
        return new Response(JSON.stringify({error: "Failed to fetch user data"}), {status: 500});
    }



}