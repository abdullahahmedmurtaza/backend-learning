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

app.post("/api/postman/people", (req, res) => {
  const { name } = req.body;
  if (!name)
    return res
      .status(400)
      .json({ success: false, msg: "Please provide the name value." });
  res.status(200).send({ success: true, data: [...people, name] });
});

// For editing / getting something, we use path param which has the id.



// Use postman to NOT create a separate frontend for every single request.

app.put("/api/postman/people/:id", (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  const person = people.find((person) => person.id === Number(id));
  if (!person)
    return res.status(400).send({ success: false, msg: "Person not found." });
  const newPeople = people.map((person) => {
    if (person.id === Number(id)) person.name = name;
    return person;
  });
  res.status(200).send({success:true, data:newPeople});
});



app.delete('/api/postman/people/:id',(req,res)=>{
  const {id} = req.params;
  const person = people.find((person)=>person.id === Number(id));
  if(!person) return res.status(400).send({success: false, msg:'No person with such id exists.'});
  const newPeople = people.filter((person)=>person.id !== Number(id));
  res.status(200).send({success:true, data:newPeople});
})





app.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});

