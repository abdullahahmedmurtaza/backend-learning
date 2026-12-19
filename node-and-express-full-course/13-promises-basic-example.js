import { readFile } from "fs";

readFile("./content/first.txt", "utf-8", (err, data) => {
  if (err) return;
  console.log(data);
});

// The problem arises when we want to for example read two files and write one.

// Promises Example --> Mostly async await is used but promises are still needed.

export const getText = (path) => {
  return new Promise((resolve, reject) => {
    readFile(path, "utf-8", (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  }); //In the promise object we again have to pass a callback with two params resolve and reject.
};

// once the function returns a promise, we can do .then and .catch.
getText("./content/first.txt")
  .then((result) => console.log(result))
  .catch((err) => console.log(err));