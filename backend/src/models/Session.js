const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
    code: String,
    players: [
        {
        playerId: String,
        name: String
        }
    ]
});

const Session = mongoose.model('Session', sessionSchema);

module.exports = Session;