import { readFile, writeFile } from "fs";
import { promisify } from "util";

// utils promisify converts methods to return a promise.

const readFilePromise = promisify(readFile);
const writeFilePromise = promisify(writeFile);

const start = async () => {
  try {
    const first = await readFilePromise("./content/first.txt");
    const second = await readFilePromise("./content/second.txt");
    await writeFilePromise(
      "./result-mind-grenade.txt",
      `Read-Write-promisify : ${first} ${second}`,
      { flag: "a" },
    );
  } catch (err) {
    console.log(err);
  }
};

start();

// The same thing can be achieved by importing like this
// import fs from 'node:fs/promises';
// and using readFile and writeFile normally.
