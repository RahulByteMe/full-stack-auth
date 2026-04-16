"use client";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useState } from "react";



export default function UserProfile() {
    const router = useRouter();
    const [userData, setUserData] = useState(null);

    const logout = async () => {
        try {
            const response = await axios.get("/api/logout");
            router.push("/login");
        } catch (error) {
            
            console.log("FULL ERROR:", error);
            console.log("RESPONSE:", error.response);
            console.log("DATA:", error.response?.data);
}
        
    };
    const getUserData = async () => {
        try{
            const response = await axios.get("/api/me");
            console.log("User Data:", response.data); 
            setUserData(response.data.user);
              
            return response.data;

        }
        catch(error){
            console.log("Error fetching user data:", error);
        }
    }


    return (    
       <div className="min-h-screen bg-white text-black dark:bg-gray-900 dark:text-white p-6">
    <h1 className="text-2xl font-bold">User Profile</h1>
    <p className="text-gray-600 dark:text-gray-300">
        This is the user profile page.
    </p>

    <br />

    {/* Get Data Button */}
    <button
        onClick={getUserData}
        className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
    >
        Get User Data
    </button>

    <br />

    {/* User Data */}
    {userData && (
        <div className="mt-4 p-4 rounded bg-gray-100 dark:bg-gray-800">
            <h2 className="text-lg font-semibold">User Information</h2>
            <p>Name: {userData.username}</p>
            <p>Email: {userData.email}</p>
        </div>
    )}

    <br />

    {/* Logout Button */}
    <button
        onClick={logout}
        className="bg-red-500 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
    >
        Logout
    </button>
</div>
    );
}