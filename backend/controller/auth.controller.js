import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import gentoken from "../config/token.js";
import sendEmail   from "../config/mail.js";


export const signup = async (req, res) => {
    console.log("SIGNUP CONTROLLER HIT");
  console.log("BODY:", req.body);
  try {
    const { name,  email, password ,phone } = req.body;

    const findByEmail = await User.findOne({ email });
    if (findByEmail) {
      return res.status(400).json({ message: "Email already exists!" });
    }

   

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      phone
    });


     res.status(201).json({
            message: "Signup successful",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        });

    const token = gentoken(newUser._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 10 * 365 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      message: "Signup successful",
      user: newUser,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

      const token = gentoken(existingUser._id);

      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 10 * 365 * 24 * 60 * 60 * 1000,
      });

    return res.status(200).json({
      message: "Signin successful",
      user: existingUser,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const signout = async (req, res) => {
  try {
    res.clearCookie("token");

    return res.status(200).json({
      message: "Signout successful",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
export const sendotp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    console.log("GENERATED OTP:", otp);

   
    user.resetOTP = otp;
    user.otpExpiry = Date.now() + 5 * 60 * 1000;
    user.isotpverified = false;

    await user.save();

   console.log("DATABASE OTP:", user.resetOTP);
console.log("OTP EXPIRES:", user.otpExpiry);
    console.log("CURRENT TIME:", Date.now());

    await sendEmail(email, otp);

    return res.status(200).json({
      message: "Email sent successfully",
    });
  } catch (error) {
    console.log("SEND OTP ERROR:", error);

    return res.status(500).json({
      message: `Send OTP error: ${error.message}`,
    });
  }
};

export const verifyotp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const cleanOtp = String(otp).trim();

    const user = await User.findOne({ email });

    console.log("EMAIL:", email);
    console.log("USER:", user);
    console.log("DATABASE OTP:", user?.resetOTP);
    console.log("FRONTEND OTP:", otp);
    console.log("OTP EXPIRES:", user?.otpExpiry);
    console.log("CURRENT TIME:", Date.now());

    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    if (String(user.resetOTP).trim() !== cleanOtp) {
      return res.status(400).json({
        message: "OTP does not match",
      });
    }

    if (user.otpExpiry < Date.now()) {
      return res.status(400).json({
        message: "OTP expired",
      });
    }

    user.isotpverified = true;
    user.resetOTP = undefined;
    user.otpExpiry = undefined;

    await user.save();

    return res.status(200).json({
      message: "OTP verified successfully",
    });
  } catch (error) {
    console.log("VERIFY OTP ERROR:", error);

    return res.status(500).json({
      message: `Verify OTP error: ${error.message}`,
    });
  }
};


export const resetpassword = async (req, res) => {
  try {
    const { email, newpassword } = req.body;

    const user = await User.findOne({ email });

    if (!user || !user.isotpverified) {
      return res.status(400).json({
        message: "OTP verification required",
      });
    }

    user.password = newpassword;
    user.isotpverified = false;

    await user.save();

    return res.status(200).json({
      message: "Password reset successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: `Reset password error: ${error.message}`,
    });
  }
};

