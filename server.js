
const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname))); 

app.post("/chat", (req, res) => {
  const message = req.body?.message || "";
  const reply = `You said: ${message}`;
  res.json({ reply });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/html1.html`);
});