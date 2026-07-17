const Tournament = require("../models/Tournament");
const Player = require("../models/Player");
const Registration = require("../models/Registration");
const Score = require("../models/Score");

// ========================================
// Create Tournament
// ========================================
const createTournament = async (req, res) => {
  try {
    const { name, maxPlayers } = req.body;

    if (!name || !maxPlayers) {
      return res.status(400).json({
        success: false,
        message: "Name and maxPlayers are required",
      });
    }

    if (maxPlayers <= 0) {
      return res.status(400).json({
        success: false,
        message: "maxPlayers must be greater than 0",
      });
    }

    const tournament = await Tournament.create({
      name,
      maxPlayers,
    });

    res.status(201).json({
      success: true,
      message: "Tournament created successfully",
      data: tournament,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================================
// Register Player
// ========================================
const registerPlayer = async (req, res) => {
  try {
    const tournamentId = req.params.id;
    const { playerId } = req.body;

    const tournament = await Tournament.findById(tournamentId);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        message: "Tournament not found",
      });
    }

    const player = await Player.findById(playerId);

    if (!player) {
      return res.status(404).json({
        success: false,
        message: "Player not found",
      });
    }

    const alreadyRegistered = await Registration.findOne({
      tournamentId,
      playerId,
    });

    if (alreadyRegistered) {
      return res.status(400).json({
        success: false,
        message: "Player already registered",
      });
    }

    const totalPlayers = await Registration.countDocuments({
      tournamentId,
    });

    if (totalPlayers >= tournament.maxPlayers) {
      return res.status(400).json({
        success: false,
        message: "Tournament is full",
      });
    }

    const registration = await Registration.create({
      tournamentId,
      playerId,
    });

    res.status(201).json({
      success: true,
      message: "Player registered successfully",
      data: registration,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================================
// Submit Score
// ========================================
const submitScore = async (req, res) => {
  try {
    const tournamentId = req.params.id;
    const { playerId, score } = req.body;

    if (!playerId || score === undefined) {
      return res.status(400).json({
        success: false,
        message: "playerId and score are required",
      });
    }

    if (score < 0) {
      return res.status(400).json({
        success: false,
        message: "Score must be greater than or equal to 0",
      });
    }

    const registration = await Registration.findOne({
      tournamentId,
      playerId,
    });

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Player is not registered",
      });
    }

    let playerScore = await Score.findOne({
      tournamentId,
      playerId,
    });

    if (playerScore) {
      playerScore.score = score;
      await playerScore.save();

      return res.status(200).json({
        success: true,
        message: "Score updated successfully",
        data: playerScore,
      });
    }

    playerScore = await Score.create({
      tournamentId,
      playerId,
      score,
    });

    res.status(201).json({
      success: true,
      message: "Score submitted successfully",
      data: playerScore,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================================
// Leaderboard
// ========================================
const getLeaderboard = async (req, res) => {
  try {
    const tournamentId = req.params.id;

    const leaderboard = await Score.find({ tournamentId })
      .populate("playerId", "name email country")
      .sort({ score: -1 });

    const ranked = leaderboard.map((player, index) => ({
      rank: index + 1,
      player: player.playerId,
      score: player.score,
    }));

    res.status(200).json({
      success: true,
      data: ranked,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ========================================
// Player Rank
// ========================================
const getPlayerRank = async (req, res) => {
  try {
    const { id, playerId } = req.params;

    const leaderboard = await Score.find({
      tournamentId: id,
    })
      .populate("playerId", "name email")
      .sort({ score: -1 });

    const index = leaderboard.findIndex(
      (player) => player.playerId._id.toString() === playerId
    );

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: "Player score not found",
      });
    }

    res.status(200).json({
      success: true,
      rank: index + 1,
      score: leaderboard[index].score,
      player: leaderboard[index].playerId,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createTournament,
  registerPlayer,
  submitScore,
  getLeaderboard,
  getPlayerRank,
};