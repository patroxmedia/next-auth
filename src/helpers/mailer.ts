import nodemailer from 'nodemailer';
import  User from '@/models/userModel';
import bcryptjs from 'bcryptjs';
export const sendEmail = async ({ email, emailType, userId }:any) => {

    try {
            //todo:configure mail for usage

         const hashedToken=   await bcryptjs.hash(userId.toString(), 10);

            if(emailType==="VERIFY"){
           const updateUser= await User.findByIdAndUpdate(userId,
            {
              $set:{
              verifyToken:hashedToken,
              verifyTokenExpiry:new Date( Date.now()+
              3600000)//expiry in 1 hours 
            }
          });

            } else if(emailType==="RESET"){

               await User.findByIdAndUpdate(userId,
                {
                  $set:{

                  forgetPasswordToken:hashedToken,
                  forgottenPasswordTokenExpiry:new Date(Date.now()+3600000)
            }
          });
            }


// Looking to send emails in production? Check out our Email API/SMTP product!
var transport = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: "5557439b36f4dd",
    pass: "594114f7f151c6"
  }
});

const mailOptions = {
    from: 'deepak.patroxmedia@gmail.com',
    to: email,
    subject: emailType === "VERIFY" ? "Verify your email" : "Reset your password",
  
     html: `
    <div style="font-family: Arial, sans-serif; background:#f9fafb; padding:20px;">
      <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:8px; padding:30px; box-shadow:0 2px 8px rgba(0,0,0,0.05);">
        <p>Click <a href="${process.env.Domain}/verifyemail?token=${hashedToken}"> here </a> to verify your email address.</p>
        <h2 style="color:#111827; margin-bottom:16px;">
          ${emailType === "VERIFY" ? "Verify your email address" : "Reset your password"}
       
        or copy and paste the following link into your browser:
        <br>${process.env.Domain}/verifyemail?token=${hashedToken}
        </div>
    </div>
  `,
  };

  const mailResponse = await transport.sendMail(mailOptions);
  return mailResponse
   

    } catch (error:any) {
        throw new Error(error.message)
    }
}