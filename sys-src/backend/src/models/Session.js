const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
    code: String,
    players: [
        {
        playerId: String,
        name: String,
        status: {
            type: String,
            enum: ['host', 'player'],
            default: 'player'
        },
        points: Number
        }
    ],
    status: {
        type: String,
        enum: ['waiting', 'active', 'ended'],
        default: 'waiting'
    }
}, { timestamps: true });

const Session = mongoose.model('Session', sessionSchema);

module.exports = Session;