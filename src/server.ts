import express from "express";
import cors from "cors";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth.ts";
import dotenv from "dotenv";

dotenv.config();


const app = express();
const port = process.env.PORT;
const host = process.env.HOST;

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));

app.all("/api/auth/*splat", toNodeHandler(auth));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(port, () => {
  console.log(`Listening on port ${host}:${port}`);
});
