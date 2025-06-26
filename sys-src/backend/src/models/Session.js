const mongoose = require('../mongooseClient');

const sessionSchema = new mongoose.Schema({
    code: String,
    // list of players with game informations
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
    // the status of the session
    status: {
        type: String,
        enum: ['waiting', 'active', 'ended'],
        default: 'waiting'
    },
    // question history with answers and points
    askedQuestions: [
        {   
            // reference to the question model
            questionId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Question'
            },
            // answers given by the players
            answers: [
                {
                    playerId: String,
                    answer: mongoose.Schema.Types.Mixed,
                    isCorrect: Boolean,
                    points: Number
                }
            ]
        }
    ]
// set last changed etc.
}, { timestamps: true });

const Session = mongoose.model('Session', sessionSchema);

module.exports = Session;