import { useState } from "react";
import "./App.css";
import axios from "axios";
import { useEffect } from "react";

function App() {
  const [jokes, setJokes] = useState([]);
  useEffect(() => {
    async function getJokesData() {
      const response = await axios.get("/api/jokes");
      setJokes(response.data);
    }
    getJokesData();
  });
  return (
    <>
      {/* <h1>Ready...</h1> */}
      <h1>Jokes</h1>
      <p>jokes count : {jokes.length}</p>
      {jokes.map((joke, index) => (
        <div key={joke.id}>
          <p>
            {index + 1}. {joke.joke}
          </p>
        </div>
      ))}
    </>
  );
}

export default App;
