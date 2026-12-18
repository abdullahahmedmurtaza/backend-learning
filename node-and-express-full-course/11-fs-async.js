import { readFile, writeFile } from "fs";


// Observe how the console.logs appear in the terminal.



console.log('Start.....');



readFile("./content/first.txt", "utf-8", (err, res) => {
  if (err) {
    console.log(err);
    return;
  }
  const first = res;
  readFile("./content/second.txt", "utf-8", (err, res) => {
    if (err) {
      console.log(err);
      return;
    }
    const second = res;
    writeFile(
      "./results.txt",
      `First content = ${first}\nSecond content = ${second}`,
      (err) => {
        if (err) {
          console.log(err);
          return;
        }
        console.log('Done with this task...');
        
      },
    );
  });
});


console.log('Starting next task...');
