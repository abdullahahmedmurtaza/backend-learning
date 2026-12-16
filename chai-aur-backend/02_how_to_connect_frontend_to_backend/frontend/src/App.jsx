import { useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [jokes, setJokes] = useState([]);

  async function getJokes(){
    const response = await axios.get('http://localhost:4000/jokes');
    console.log(response.data)
  }
  return (
    <>
      {/* <h1>Ready...</h1> */}
      <h1>Jokes</h1>
      <p>jokes count : {jokes.length}</p>
      {jokes.map((joke, index) => {
        <div key={joke.id}>
          <p>
            {index + 1}. {joke.joke}
          </p>
        </div>;
      })}
    </>
  );
}

export default App;
