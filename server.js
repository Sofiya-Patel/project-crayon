const express = require("express");
const fs = require("fs");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

app.post("/submit-form", (req, res) => {
  const newEntry = req.body;

  let data = [];
  if (fs.existsSync("submissions.json")) {
    const fileData = fs.readFileSync("submissions.json");
    data = JSON.parse(fileData);
  }

  data.push(newEntry);
  fs.writeFileSync("submissions.json", JSON.stringify(data, null, 2));

  console.log("✅ New submission:", newEntry);
  res.status(200).send({ message: "Form submitted successfully!" });
});

app.get("/api/submissions", (req, res) => {
  if (fs.existsSync("submissions.json")) {
    const data = JSON.parse(fs.readFileSync("submissions.json"));
    res.json(data);
  } else res.json([]);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
