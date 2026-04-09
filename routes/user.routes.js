const express = require("express");
const {signup} = require("../controllers/user.controller")

// router

const router = express.Router();

// api endpoints
router.post("/sign-up", signup)

module.exports = router