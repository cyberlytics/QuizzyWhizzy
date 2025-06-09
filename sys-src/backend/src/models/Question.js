const mongoose = require('../mongooseClient');

const questionSchema = new mongoose.Schema({
    questionText: {
        type: String,
        required: true,
    },
    questionMedia: {
        type: mongoose.Schema.Types.Mixed,
        default: null,
    },
    type: {
        type: String,
        enum: ['multiple-choice', 'freetext', 'emoji-guess', 'opinion-choice', 'estimation', 'who-would-rather'],
        required: true,
    },
    options: [
        {
            text: String,
            value: String
        }
    ],
    correctAnswers: [String],
    acceptedAnswers: [String] // field where we can define answers for the freetext questions which will be acceptable (e.g. switch to similarity based right-answer detection?)
    //settings: mongoose.Schema.Types.Mixed,
}, { timestamps: true });

const Question = mongoose.model('Question', questionSchema);

module.exports = Question;
