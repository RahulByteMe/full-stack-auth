"use client";
import { useEffect,useState } from "react";
import { useRouter } from "next/navigation";

import axios from "axios";
import { useSearchParams } from "next/navigation";
import { verify } from "crypto";

export default  function VerifyEmail() {
    const router = useRouter();
    const searchParams = useSearchParams(); 
   const token = searchParams.get("token");
    const [verified, setVerified] = useState(false);
    const [error, setError] = useState(false);

     useEffect(() => {
         if (!token) return;
        const verifyUser = async () => {
            try {
                if (!token) {
                    router.push("/login");
                    return;
                }

                const res = await axios.get("/api/verifyEmail?token=" + token);

                console.log(res.data);

                setVerified(true);

                setTimeout(() => {
                    router.push("/login");
                }, 2000);

            } catch (err) {
                console.log(err.response?.data);
                setError(true);
            }
        };

        verifyUser();
    }, [token]);
    return (
        <div className="flex items-center justify-center min-h-screen">
            {verified && (
                <h1 className="text-green-500">
                    ✅ Email Verified Successfully
                </h1>
            )}

            {error && (
                <h1 className="text-red-500">
                    ❌ Invalid or Expired Token
                </h1>
            )}

            {!verified && !error && (
                <h1>🔄 Verifying...</h1>
            )}
        </div>
    );

   

}
