

import { NextResponse } from "next/server";

export async function GET(){
    try {
        const response =  NextResponse.json(
             { message: "Logged out" } , { status: 200 }
        )

       response.cookies.delete("token" );
        return response;

    } catch (error) {
      
        return NextResponse.json({ error: "Failed to log out" }, { status: 500 });
    }
}