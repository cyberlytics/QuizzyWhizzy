const mongoose = require('../mongooseClient');

const questionSchema = new mongoose.Schema({
    questionText: {
        type: String,
        required: true,
    },
    // additional media to the question like images or emojis
    questionMedia: {
        type: mongoose.Schema.Types.Mixed
    },
    // type of question
    type: {
        type: String,
        enum: ['multiple-choice', 'freetext', 'emoji-guess', 'opinion-choice', 'estimation', 'who-would-rather'],
        required: true,
    },
    // options displayed to the user (for example in multiple choice questions)
    options: [
        {
            text: String,
            value: String
        }
    ],

    correctAnswers: [String],
    acceptedAnswers: [String] // field where we can define answers for the freetext questions which will be acceptable
}, { timestamps: true });

const Question = mongoose.model('Question', questionSchema);

module.exports = Question;
