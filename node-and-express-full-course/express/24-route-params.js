import express from "express";
import { products } from "./data.js";
const PORT = process.env.PORT || 3000;
const app = express();
app.get("/", (req, res) => {
  res.send("<h1>Home Page</h1>");
});
app.get("/api/products", (req, res) => {
  const newProducts = products.map((product) => {
    const { id, image, name } = product;
    return { id, image, name };
  });
  res.json(newProducts);
});
// Route Params --> aka path parameters --> used to request a specific resource.
app.get("/api/products/:productId", (req, res) => {
  // console.log(req.params.productId);

  const specificProduct = products.find(
    (product) => product.id === Number(req.params.productId),
  );
  if (!specificProduct) return res.status(404).send("Product does not exist.");
  return res.json(specificProduct);
});

app.get("/api/products/:productId/reviews/:reviewId", (req, res) => {
  console.log(req.params);
  res.json("Hello World.");
});

app.all("*", (req, res) => {
  res.status(404).send("<h1>Resource not found.</h1>");
});
app.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});
