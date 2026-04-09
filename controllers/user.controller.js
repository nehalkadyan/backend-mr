const User = require("../models/UserModel");

// signup controller

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // create user

    const newUser = new User({
      name,
      email,
      password,
    });

    // save user

    await newUser.save();

    // response
    return res
      .status(201)
      .json({ message: "User created successfully", user: newUser });
  } catch (err) {}
};

module.exports = {signup}