import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// Import your game routes
import memoryMatchRouter from "./games/memory_match.js";
import spendEarnRouter from "./games/spend_earn_quest.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Disable caching for all responses
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// Game API endpoints
app.use("/api/memory", memoryMatchRouter);
app.use("/api/spendquest", spendEarnRouter);

// Serve game pages
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Game Service</title>
      <style>
        body {
          background: linear-gradient(135deg, #dff3ff, #bfe2ff);
          min-height: 100vh;
          margin: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          font-family: "Segoe UI", sans-serif;
        }
        h1 {
          color: #063970;
          margin-bottom: 40px;
        }
        .games {
          display: flex;
          gap: 30px;
        }
        .game-card {
          background: white;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 14px rgba(0,0,0,0.1);
          text-align: center;
          transition: 0.3s ease;
        }
        .game-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 20px rgba(0,0,0,0.15);
        }
        .game-card h2 {
          color: #063970;
          margin-bottom: 15px;
        }
        .game-card a {
          display: inline-block;
          margin-top: 15px;
          padding: 10px 20px;
          background: #063970;
          color: white;
          text-decoration: none;
          border-radius: 8px;
          transition: 0.2s ease;
        }
        .game-card a:hover {
          background: #0b4f94;
        }
      </style>
    </head>
    <body>
      <h1>🎮 Game Service</h1>
      <div class="games">
        <div class="game-card">
          <h2>💎 Memory Match</h2>
          <p>Match pairs of cards and earn coins!</p>
          <a href="/memory/memory.html">Play Now</a>
        </div>
        <div class="game-card">
          <h2>🗺️ Spend & Earn Quest</h2>
          <p>Make smart spending choices to earn rewards!</p>
          <a href="/spendquest/map.html">Play Now</a>
        </div>
      </div>
    </body>
    </html>
  `);
});

// Start server
const PORT = 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🎮 Game Service is running on http://0.0.0.0:${PORT}`);
});