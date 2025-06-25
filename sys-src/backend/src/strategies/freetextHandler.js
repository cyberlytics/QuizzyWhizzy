// handling for freetext questions
// source: https://www.npmjs.com/package/string-similarity

const stringSimilarity = require('string-similarity');

module.exports = {
    type: 'freetext',
    needsAllAnswers: false,
    // validation
    validate: (question, answer) => {
        if(answer !== undefined && answer.answer !== null) {
            return true;
        }
        return false;
    },
    // evaluation
    evaluate: (question, answer) => {
        // ignore case, trim (remove spaces at the end)
        answer = answer.toString().toLowerCase().trim();

        // get correct and accepted answers
        const correctAnswers = new Set(question.correctAnswers.map(an => an.toLowerCase().trim()));
        const acceptedAnswers = new Set(question.acceptedAnswers.map(an => an.toLowerCase().trim()));
        const allAcceptedAnswers = new Set(correctAnswers);

        acceptedAnswers.forEach(acceptedAnswer => {
            allAcceptedAnswers.add(acceptedAnswer);
        })

        // String Similarity: an answer can even be correct with a typo
        let bestSimilarity = 0;
        for(let correctAnswerElement of allAcceptedAnswers) {
            let tempSimilarity = stringSimilarity.compareTwoStrings(answer, correctAnswerElement);
            if(tempSimilarity > bestSimilarity) {
                bestSimilarity = tempSimilarity;
            }
        }

        console.log("BestSimilarity: " + bestSimilarity);

        // which similarity is needed to rate an answer as correct?
        const correctAnswerThreshold = 0.5;

        const answerScore = 100; // Points for correct answer
        let points = 0;

        const isCorrect = bestSimilarity >= correctAnswerThreshold;

        if(isCorrect) {
            points = answerScore;
        }

        return {
            isCorrect: isCorrect,
            answer,
            points
        };
    }
};
