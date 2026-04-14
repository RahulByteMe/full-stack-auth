"use client";
import React,{useEffect }from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";


export default function Login() {
   const router = useRouter();
    const [user, setUser] = React.useState({
       
        email: "",
        password: "",
    });

    const [buttonDisabled, setButtonDisabled] = React.useState(true);

    useEffect(
        () => {
            if (user.email.length>0 && user.password.length>0) {
                setButtonDisabled(false);
            } else {
                setButtonDisabled(true);
            }
        },
        [user]
    )

    const onLogin = async (e) => {
      e.preventDefault();
      try{
        const response = await axios.post("/api/login", user);
        router.push("/profile")

      }catch(err){
        toast.error(err.response.data.message);
      }

    }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      
      <form
        onSubmit={onLogin}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-6"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800">
          Login
        </h1>

       

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Email
          </label>
          <input
            type="email"
            value={user.email}
            onChange={(e) =>
              setUser({ ...user, email: e.target.value })
            }
            className="w-full mt-1 p-2 border rounded-lg border-gray-500 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter email"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-600">
            Password
          </label>
          <input
            type="password"
            value={user.password}
            onChange={(e) =>
              setUser({ ...user, password: e.target.value })
            }
            className="w-full mt-1 p-2 border rounded-lg border-gray-500 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Enter password"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-200"
        >
          {buttonDisabled ? "Please fill all the fields" : "Login"}
        </button>

        {/* signup Link */}
        <p className="text-sm text-center text-gray-600">
          Already have an account?{" "}
          <Link href="/signup" className="text-blue-500 hover:underline">
            signup
          </Link>
        </p>
      </form>
    </div>
  );
  
}