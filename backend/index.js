import express from "express";
import cors from "cors";

// Import your game routes
import memoryMatchRouter from "./games/memory_match.js";
import spendEarnRouter from "./games/spend_earn_quest.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // allows JSON body in requests

// Game API endpoints
app.use("/api/memory", memoryMatchRouter);
app.use("/api/spendquest", spendEarnRouter);

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🎮 Game Service is running on http://localhost:${PORT}`);
});