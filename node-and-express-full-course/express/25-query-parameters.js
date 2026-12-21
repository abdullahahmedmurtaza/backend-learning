// query parameter (url parameters) are used to send some additional data with our url. --> start with ?query= and jouined with & sign

// How to set up query string parameters.

import express from "express";
import { products } from "./data.js";
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/api/v1/query", (req, res) => {
  let sortedProducts = [...products];
  const { search, limit } = req.query;
  //   Use 'if' only for the logic and never send the response in it, because you cannot send 2 responses to the same request. --> or use return to send the response if needed in certain cases.
  if (search) {
    sortedProducts = sortedProducts.filter((product) =>
      product.name.startsWith(search),
    );
  }
  if (limit) {
    sortedProducts = sortedProducts.slice(0, Number(limit));
  }
  if (sortedProducts.length === 0)
    // res.status(200).send("Product not found");
    res.status(200).json({ success: true, data: [] }); //Much more common and better instead of just a message.


    // Good practice --> use return at the end anyways.
     
  return res.status(200).send(sortedProducts);
});

app.all("*", (req, res) => {
  res.status(404).send("<h1>Resource Not Found...</h1>");
});
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
