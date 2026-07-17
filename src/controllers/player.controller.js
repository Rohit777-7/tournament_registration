const Player = require("../models/Player");

// Create Player
const createPlayer = async (req, res) => {
  try {
    const { name, email, country } = req.body;

    // Validation
    if (!name || !email || !country) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check duplicate email
    const existingPlayer = await Player.findOne({ email });

    if (existingPlayer) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    // Create player
    const player = await Player.create({
      name,
      email,
      country,
    });

    res.status(201).json({
      success: true,
      message: "Player created successfully",
      data: player,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createPlayer,
};