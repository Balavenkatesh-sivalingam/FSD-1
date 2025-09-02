
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db")
const userRoutes = require("./routes/userRoutes")
const cors = require("cors")

dotenv.config(); //to load the env variables

const app = express()

app.use(express.json());

connectDB();

app.use(cors());

app.use("/api/users", userRoutes)

PORT = process.env.PORT

app.listen(PORT, () => {
    console.log("server is connected successfully")
})