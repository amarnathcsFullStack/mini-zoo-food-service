// run `node index.js` in the terminal
const express = require("express");

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  next();
});

app.post("/feed", (req, res) => {
  res.json({
    food: "meat",
    amount: 1
  });
  console.log("🍖 Food Service was called!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Food Service is running on port ${PORT}`);
});