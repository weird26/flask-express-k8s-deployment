const express = require("express");
const axios = require("axios");

const app = express();
const port = 3000;

const backendUrl = process.env.BACKEND_URL || "http://localhost:5000";

app.get("/", async (req, res) => {
  try {
    const response = await axios.get(backendUrl);
    res.send(`
      <h1>Express Frontend Running!</h1>
      <h2>Backend Response:</h2>
      <pre>${JSON.stringify(response.data)}</pre>
    `);
  } catch (error) {
    res.send("Error connecting to backend: " + error);
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
