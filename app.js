const express = require("express");
const app = express();

const name = "Momina Salim";
const age = 21;

app.get("/", (req, res) => {
  res.send(`<h1>Hello, ${name}!</h1><p>Age: ${age}</p><p>Signup page added</p>`);
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server is running at http://localhost:3000");
});