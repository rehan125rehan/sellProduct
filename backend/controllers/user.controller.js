// import { User } from "../models/user.model.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";




export const register = async (req, res) => {
  try {
    const { fullname, email, phoneNumber, password } = req.body;
    console.log(req.body);
    if (!fullname || !email || !phoneNumber || !password) {
      return res.status(400).json({
        message: "Something is missing",
        success: false,
      });
    }

    // Check duplicate user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists with this email.",
        success: false,
      });
    }



    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    await User.create({
      fullname,
      email,
      phoneNumber,
      password: hashedPassword,

    });
    let data = {
      fullname,
      email,
      phoneNumber
    }
    return res.status(201).json({
      message: "Account created successfully.",
      success: true,
      data: data
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({
      message: "Server error",
      success: false,
    });
  }
};


export const login = async (req, res) => {

  try {
    const { email, password } = req.body;



    if (!email || !password) {
      return res.status(400).json({
        message: "Something is missing",
        success: false
      });
    };
    let user = await User.findOne({ email });
    // console.log("User found:", user);
    if (!user) {
      return res.status(400).json({
        message: "Incorrect email or password.",
        success: false,
      })
    }
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(400).json({
        message: "Incorrect email or password.",
        success: false,
      })
    };

    const tokenData = {
      userId: user._id
    }
    // console.log("Token Data:", tokenData);
    // console.log("rehan");
    // const token = await jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '1d' });
    const token = await jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '1d' });
    // console.log("Generated Token:", token);
    user = {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      phoneNumber: user.phoneNumber,

    }

    return res.status(200).cookie("token", token, { maxAge: 1 * 24 * 60 * 60 * 1000, httpOnly: true, sameSite: 'strict' }).json({
      message: `Welcome back ${user.fullname}`,
      user,
      token,
      success: true
    })


  } catch (error) {
    console.log(error);
  }
}

