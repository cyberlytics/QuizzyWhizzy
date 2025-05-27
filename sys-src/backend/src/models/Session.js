const mongoose = require('../mongooseClient');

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
    },
    askedQuestions: [
        {
            questionId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Question'
            },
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
}, { timestamps: true });

const Session = mongoose.model('Session', sessionSchema);

module.exports = Session;