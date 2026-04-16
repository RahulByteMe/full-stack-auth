import nodemailer from "nodemailer";
import User from "@/models/userModels"; 
 import crypto from "crypto";
console.log("Mailer helper loaded");

export  async function sendMail(email,emailType,userId) {
   try{
   

        const hashedToken = crypto.randomBytes(32).toString("hex"); // hash user if upto 10 times to create token
     if (emailType === "VERIFY") {
            await User.findByIdAndUpdate(userId, 
                {
                    verifyToken: hashedToken,
                     verifyTokenExpiry: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
                })
        } else if (emailType === "RESET"){
            await User.findByIdAndUpdate(userId, 
                {
                    forgotPasswordToken: hashedToken,
                    forgotPasswordTokenExpiry: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
            })
        }

    var transporter = nodemailer.createTransport({
        host: "sandbox.smtp.mailtrap.io",
        port: 2525,
        auth: {
            user: "c6910f88f59fbd",
            pass: "202ed885621827",
        }
        });

    const response = await transporter.sendMail({
        from: '"rahul@y.com" <rahul@y.com>', // sender address
        to: email, // list of recipients
        subject: "email verification", // subject line
        text: "Please verify your email address.", // plain text body
        html: `<p>Click <a href="${process.env.DOMAIN}/verifyEmail?token=${hashedToken}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
            or copy and paste the link below in your browser. <br> ${process.env.DOMAIN}/verifyEmail?token=${hashedToken}
            </p>`
  });
    return response;

   }
    catch(error){
    console.log("MAIL ERROR:", error);
    throw error; 
}
}