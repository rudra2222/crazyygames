const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
    gID: String,
    gname: String,
    gUrl: String,
    gDesc: String,
    category: String,
    thumbnail: String,
    small_wall: String,
    wall: String,
    orientation: String
}, { collection: 'g' });

const Game = mongoose.model('game', gameSchema);

module.exports = Game;
