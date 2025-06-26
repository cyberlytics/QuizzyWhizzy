// handling for opinion-choice questions
const max_score = 5;
const mid_score = 3;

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
            counts[answer] = (counts[answer] || 0) + 1;
            if ((counts[answer] || 0) > max) {
                max = (counts[answer] || 0);
            }
        }
        const ret = [];
        // check if all answers have been voted the same amount of time
        const values = Object.values(counts);
        const allEqual = values.every(v => v === values[0]);

        for (const evaluation of answers) {
            const count = counts[evaluation.answer.toString()];
            var points = 0;
            if (allEqual){
                points = mid_score;
            } else if (count == max) {
                points = max_score;
            }
            ret.push({ playerId: evaluation.playerId, points });
        }
        console.log("return: " + ret);
        return ret;
    }
};
