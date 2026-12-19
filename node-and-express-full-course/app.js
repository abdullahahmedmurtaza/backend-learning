import {readFile, writeFile} from 'fs';
import {promisify} from 'utils';

// utils promisify converts methods to return a promise.

const readFilePromise = promisify(readFile);
const writeFilePromise = promisify(writeFile);
