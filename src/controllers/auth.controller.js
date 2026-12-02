const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const userModel = require("../models/user.model");

async function registerUser(req, res) {
    const { username, email, password } = req.body;

    const isUserExist = await userModel.findOne({ 
        $or: [{ username }, { email }]
    });

    if (isUserExist) {
        return res.status(400).json({ 
            message: "User already exists" 
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hashedPassword
    });

    const token = jwt.sign({ 
        id: user._id 
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })

}



module.exports = {registerUser}