const express = require("express");
const cors = require("cors");

const app = express();


app.use(cors());

const data = require("./data.json");

app.get("/", (req, res) => {
  res.json(data);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
