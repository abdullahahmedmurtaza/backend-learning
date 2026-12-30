import mongoose from "mongoose";
import {DB_NAME} from '../constants.js'
async function connectDB() {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log(
      `MONGODB CONNECTED SUCCESSFULLY -- HOSTNAME : ${connectionInstance.connection.host}`
    );
  } catch (error) {
    console.error("DB Connection Error : ", error);
    process.exit(1);
  }
}

export default connectDB;
