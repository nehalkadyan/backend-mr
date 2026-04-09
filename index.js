const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv").config();
const cors = require("cors");
const userRoutes = require("./routes/user.routes")
const app = express();

//middleware

app.use(express.json());

// allowing cross-origin requests
app.use(cors());

// connecting to the database 
mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("Connected to the mongodb");
}).catch((err) => {
    console.log("Error connecting to the database", err);
})

app.use("/api", userRoutes)

app.listen(4000, (req, res) => {
    console.log("Server is running on port 4000");
})