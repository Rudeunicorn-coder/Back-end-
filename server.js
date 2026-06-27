const dns = require('node:dns');
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require("./route/user.route.js");

const server = express();
const PORT = process.env.PORT;

server.use(express.json());
server.use("/api/auth",userRoutes);

server.get("/", (req, res) => {
  res.send("Hello boss your work is done");
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

mongoose 
.connect(process.env.MONGO_URI) 
.then(() => console.log("GladlyConnected to my MongoDB"))
.catch((error) => console.log("MongoDB connection error:", error));