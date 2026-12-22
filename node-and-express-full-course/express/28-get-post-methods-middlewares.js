import express from "express";
import { people } from "./data.js";
const PORT = process.env.PORT || 4000;

const app = express();

app.use(express.static("./methods-public"));

// parse form data
// urlencoded --> parses incoming requests with urlencoded payloads and is based on body-parser.
app.use(express.urlencoded({ extended: false }));

// How to handle incoming json data? --> use express.json.

app.use(express.json());

app.get("/api/people", (req, res) => {
  res.status(200).send({ success: true, data: people });
});

app.post("/api/people", (req, res) => {
  const { name } = req.body;
  if (!name)
    return res
      .status(400)
      .json({ success: false, msg: "Please provide the value" });
  res.status(201).json({ success: true, person: name });
});

app.post("/login", (req, res) => {
  const { name } = req.body;
  if (name) return res.status(200).send(`Welcome ${name}`);
  // console.log(req.body);
  res.status(401).send("Please provide the credentials.");
});

app.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});

// Use postman to NOT create a separate frontend for every single request.
