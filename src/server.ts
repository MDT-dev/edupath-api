import 'dotenv/config';
import express from "express";
import userRoutes from "./routes/user.routes"; // sem .js

const app = express();
app.use(express.json());
app.use("/users", userRoutes);

app.listen(3333, () => {
  console.log("🚀 Server running on http://localhost:3333");
});
