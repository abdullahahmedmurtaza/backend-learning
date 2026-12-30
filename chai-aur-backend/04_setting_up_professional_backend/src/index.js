import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";
import express from "express";
// Simple approach to connect with a database. (THERE IS A BETTER APPROACH AS WELL)
const app = express();
(async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
    app.on("error", (error) => {
      console.error("Error : ", error);
      throw error;
    });
    app.listen(process.env.PORT, () => {
      console.log(`Server Listening on port ${process.env.PORT}`);
    });
  } catch (error) {
    console.error("Error : ", error);
    throw error;
  }
})();
