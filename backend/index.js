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
        * {
          box-sizing: border-box;
        }
        body {
          background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
          min-height: 100vh;
          margin: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          font-family: "Inter", "Segoe UI", sans-serif;
          overflow-x: hidden;
        }
        h1 {
          background: linear-gradient(90deg, #a855f7, #ec4899, #f97316);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 50px;
          text-shadow: 0 0 30px rgba(168, 85, 247, 0.5);
          letter-spacing: -1px;
        }
        .games {
          display: flex;
          gap: 40px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .game-card {
          background: rgba(30, 20, 60, 0.7);
          backdrop-filter: blur(10px);
          padding: 40px;
          border-radius: 20px;
          border: 2px solid rgba(168, 85, 247, 0.3);
          box-shadow: 0 8px 32px rgba(168, 85, 247, 0.2);
          text-align: center;
          transition: all 0.3s ease;
          width: 300px;
        }
        .game-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 50px rgba(168, 85, 247, 0.4);
          border-color: rgba(168, 85, 247, 0.6);
        }
        .game-card h2 {
          background: linear-gradient(90deg, #a855f7, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-size: 2rem;
          margin-bottom: 15px;
          font-weight: 700;
        }
        .game-card p {
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 25px;
          font-size: 1rem;
        }
        .game-card a {
          display: inline-block;
          padding: 12px 30px;
          background: linear-gradient(90deg, #a855f7, #ec4899, #f97316);
          color: white;
          text-decoration: none;
          border-radius: 25px;
          font-weight: 600;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(168, 85, 247, 0.4);
        }
        .game-card a:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 25px rgba(168, 85, 247, 0.6);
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
const PORT = 5050;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🎮 Game Service is running on http://0.0.0.0:${PORT}`);
});