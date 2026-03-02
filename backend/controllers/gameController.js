const Game = require('../models/Game');

const getGames = async (req, res) => {
    try {
        console.log("Fetching games from the database...");
        const games = await Game.find({});
        res.status(200).json(games);
    } catch (error) {
        console.error("Error fetching games from DB:", error);
        res.status(500).json({ message: "Failed to fetch games" });
    }
};

module.exports = {
    getGames,
};
