import connectDB from "./db/db.js";
import dotenv from "dotenv";
import app from "./app.js";

dotenv.config({
  path: "../.env",
});

// // Simple approach to connect with a database. (THERE IS A BETTER APPROACH AS WELL)
// const app = express();
// (async () => {
//   try {
//     await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
//     app.on("error", (error) => {
//       console.error("Error : ", error);
//       throw error;
//     });
//     app.listen(process.env.PORT, () => {
//       console.log(`Server Listening on port ${process.env.PORT}`);
//     });
//   } catch (error) {
//     console.error("Error : ", error);
//     throw error;
//   }
// })();
connectDB()
  .then(() => {
    app.on('error',(error)=>{
      console.log('Error : ', error);
      throw error;
      // process.exit(1);
    });
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server listening on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log("Error : ", error);
    throw error;
  });
