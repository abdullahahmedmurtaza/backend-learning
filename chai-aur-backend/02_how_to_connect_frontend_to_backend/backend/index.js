import express from "express";
import "dotenv/config";
const app = express();

const PORT = process.env.PORT || 3000;

// Middleware to serve static files of React build (Bad Practice but  saves server costs and CI/CD pipelines) --> because frontend changes are not propagated.

// Remove the home route before serving.
app.use(express.static('dist'));

// app.get("/", (req, res) => {
//   res.send("<h1>Server Home Page...</h1>");
// });


app.get("/api/jokes", (req, res) => {
  // Route to get a list of 5 jokes
  const jokes = [
    {
      id: 1,
      joke: "Why don't scientists trust atoms? Because they make up everything!",
    },
    {
      id: 2,
      joke: "Why did the scarecrow win an award? Because he was outstanding in his field!",
    },
    {
      id: 3,
      joke: "What do you call a fake noodle? An impasta!",
    },
    {
      id: 4,
      joke: "Why don't skeletons fight each other? They don't have the guts.",
    },
    {
      id: 5,
      joke: "What did the ocean say to the beach? Nothing, it just waved.",
    },
  ];
  res.json(jokes);
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
