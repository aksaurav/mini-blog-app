import express, { urlencoded } from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config.js";
import postRouter from "./Routes/postRoutes.js";
import userRoutes from "./Routes/userRoutes.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mongo DB Connections
connectDB();

// Routes
app.use("/api/posts", postRouter);
app.use("/api/auth", userRoutes);

app.listen(PORT, () => {
  console.log(`Yay! Server has started on PORT: ${PORT}`);
});
