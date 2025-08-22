import express from "express";
import connectDB from "./config/db.js";
import postRoutes from "./routes/postRoutes.js";

const app = express();
app.use(express.json());

// Connect DB
connectDB();

// Routes
app.use("/", postRoutes);

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
 