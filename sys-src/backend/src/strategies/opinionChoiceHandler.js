// handling for opinion-choice questions
module.exports = {
    type: 'opinion-choice',
    needsAllAnswers: true,
    // validation
    validate: (question, answer) => {
        return answer?.answer !== undefined && answer.answer !== null && answer.answer !== '';
    },
    evaluate: (question, answers) => {
        const counts = {};
        let max = 0;
        for (const ans of answers) {
            const answer = ans.answer.toString();
            counts[answer] = (counts[answer] || 0);
            if ((counts[answer] || 0) > max) {
                max = (counts[answer] || 0);
            }
        }
        const ret = [];
    
        for (const eval of answers) {
            const count = counts[eval.answer.toString()];
            var points = 0;
            if (count == max) {
                points = 10;
            }
            ret.push({ playerId: eval.playerId, points });
        }
        console.log("return: " + ret);
        return ret;
    }
};
