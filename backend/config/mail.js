import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASSWORD,
  },
});

const sendEmail = async (to, otp) => {
  const mailOptions = {
    from: process.env.EMAIL,
    to: to,
    subject: "RESET YOUR PASSWORD",
    html: `<p>Your OTP is: <b>${otp}</b>. It expires in 2 minutes.</p>`,
  };

  await transporter.sendMail(mailOptions);
};

export default sendEmail;