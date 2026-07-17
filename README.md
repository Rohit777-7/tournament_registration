# Tournament Registration & Leaderboard System

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose

## Features

- Create Player
- Create Tournament
- Register Player
- Submit Score
- Leaderboard
- Player Rank

## Installation

```bash
git clone <repository-url>

cd tournament-registration-system

npm install
```

Create `.env`

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Run

```bash
npm run dev
```

## API Endpoints

### Player

POST /players

### Tournament

POST /tournaments

### Register Player

POST /tournaments/:id/register

### Submit Score

POST /tournaments/:id/score

### Leaderboard

GET /tournaments/:id/leaderboard

### Player Rank

GET /tournaments/:id/player/:playerId