import express from "express";

import catalogRoutes from "./routes/catalog.route";

const app = express();
app.use(express.json());

app.get("/", (req, res, next) => {
  return res.json({ msg: "message" });
});

app.use('/', catalogRoutes);

export default app; 
