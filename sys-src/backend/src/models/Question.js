const mongoose = require('../mongooseClient');

const questionSchema = new mongoose.Schema({
    questionText: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        enum: ['multiple-choice', 'freetext'],
        required: true,
    },
    options: [
        {
            text: String,
            value: String
        }
    ],
    correctAnswers: [String],
    settings: mongoose.Schema.Types.Mixed,
}, { timestamps: true });

const Question = mongoose.model('Question', questionSchema);

module.exports = Question;
