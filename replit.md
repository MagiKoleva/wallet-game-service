# Game Service

A collection of browser-based games with a Node.js/Express backend. This project includes two engaging games: Memory Match and Spend & Earn Quest.

## Overview

**Purpose**: Educational gaming platform that teaches memory skills and financial decision-making through interactive games.

**Tech Stack**:
- Backend: Node.js with Express (port 5000)
- Frontend: Vanilla HTML, CSS, and JavaScript
- External Libraries: Canvas Confetti for celebration effects

**Current State**: Fully functional and ready to use. Both games are playable with a clean landing page.

## Project Structure

```
.
├── backend/
│   ├── games/
│   │   ├── memory_match.js       # API endpoints for Memory Match game
│   │   └── spend_earn_quest.js   # API endpoints for Spend Quest game
│   ├── state/
│   │   └── sessions.js           # In-memory session storage
│   ├── index.js                  # Main Express server
│   └── package.json              # Backend dependencies
└── frontend/
    ├── memory/
    │   ├── memory.html           # Memory Match game page
    │   ├── memory.css            # Game styling
    │   └── memory.js             # Game logic
    └── spendquest/
        ├── map.html              # Spend Quest game page
        ├── map.css               # Game styling
        └── map.js                # Game logic
```

## Features

### Memory Match Game
- Match pairs of financial-themed emoji cards
- Earn coins based on performance (better accuracy = more coins)
- Track tries and coins earned
- Confetti celebration on completion
- Restart functionality

### Spend & Earn Quest Game
- 8 levels of spending decision scenarios
- Difficulty progression: Easy → Medium → Hard → Boss
- Earn rewards based on smart financial choices
- Visual progress tracking
- Random reward system upon completion
- Interactive node-based map interface

## Recent Changes

**November 8, 2025**: Initial Replit setup
- Configured backend to serve static frontend files
- Added cache-control headers to prevent caching issues
- Updated all API calls to use relative paths (works across environments)
- Set server to bind to 0.0.0.0:5000 for Replit compatibility
- Created landing page with game selection
- Configured workflow and deployment settings

## Architecture

**Backend**:
- Express server on port 5000
- CORS enabled for cross-origin requests
- Serves static files from frontend directory
- In-memory session storage (data resets on server restart)
- RESTful API endpoints for game logic

**Frontend**:
- Vanilla JavaScript (no framework)
- CSS with gradient backgrounds and animations
- Canvas Confetti library for celebrations
- Responsive card-based layouts

**API Endpoints**:
- `POST /api/memory/start` - Start new memory game
- `POST /api/memory/check` - Check card match
- `GET /api/memory/results/:userId` - Get game results
- `GET /api/spendquest/level/:id` - Get scenario for level
- `POST /api/spendquest/choose` - Submit choice

## Running the Project

**Development**:
The project runs automatically via the configured workflow. The server starts on port 5000 and serves both the API and frontend.

**Deployment**:
Configured for autoscale deployment (stateless web app). The deployment will:
- Run `node backend/index.js`
- Automatically scale based on traffic
- Use port 5000 for HTTP requests

## Important Notes

- **Session Storage**: User sessions are stored in-memory and will reset when the server restarts
- **No Database**: Currently uses in-memory storage - consider adding a database for persistent data
- **Cache Control**: Cache headers are disabled to ensure users see updates immediately
- **Demo User**: Frontend uses "demoUser" as the userId - can be replaced with real authentication later

## Future Enhancements

Potential improvements:
- Add user authentication system
- Implement persistent database storage
- Add leaderboards and high scores
- Create more game variations
- Add difficulty settings
- Implement multiplayer features
- Add sound effects and music
