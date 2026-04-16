import connectDB from "@/dbConfig/dbConfig";
import { NextResponse } from "next/server";
import User from "@/models/userModels";

export async function GET(request) {
    try {
        await connectDB(); // ✅ FIX

        const { searchParams } = new URL(request.url);
        const token = searchParams.get("token");

        console.log("TOKEN:", token);

        const user = await User.findOne({
            verifyToken: token,
            verifyTokenExpiry: { $gt: Date.now() }
        });

        console.log("USER FOUND:", user);

        if (!user) {
            return NextResponse.json({ error: "Invalid token" }, { status: 400 });
        }

        user.isVerified = true;
        user.verifyToken = undefined;
        user.verifyTokenExpiry = undefined;
        await user.save();

        return NextResponse.json({
            message: "Email verified successfully",
            success: true
        });

    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}