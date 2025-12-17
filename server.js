const dotenv = require("dotenv"); // require package
dotenv.config(); // Loads the environment variables from .env file
// load Express
const express = require('express');
//Require Mongoose
const mongoose = require("mongoose");
const methodOverride = require("method-override");

const app = express();

// Set view engine
app.set('view engine', 'ejs');

// Connect to MongoDB using the connection string in the .env file
mongoose.connect(process.env.MONGODB_URI);

// log connection status to terminal on start
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

const produceRouter = require("./controllers/fruit.js");

app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(express.static('public'));

// GET /
app.get("/", async (req, res) => {
  res.render("index.ejs");
});

// Use the produce router for all /produce routes
app.use("/produce", produceRouter);

app.listen(3000, () => {
  console.log('Listening on port 3000');
});