const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to my Node.js CI/CD Project!");
});

app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    message: "Application is running successfully!"
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
