// handling for estimation questions
module.exports = {
    type: 'estimation',
    needsAllAnswers: true,
    // validation
    validate: (question, playerAnswers) => {
        // check in every answer if it is a number
        for (const ans of playerAnswers) {
            const playerAnswer = ans.answer.toString();
            if(isNaN(playerAnswer)) {
                return false;
            }
        }
        return true;
    },
    // evaluation
    evaluate: (question, playerAnswers) => {

        // maximum possible points
        const answerScore = 5;

        // Calculate points

        // take all answers and compare with correct answer
        const ret = [];
        const distMap = new Map();
        let maxDist = 0;

        for (const pa of playerAnswers) {
            // do not count empty answers
            if(pa.answer === "") {
                continue;
            }
            const dist = Math.abs(Number(pa.answer) - Number(question.correctAnswers));
            distMap.set(pa, dist);
            // biggest distance should not get points
            if(dist > maxDist) {
                maxDist = dist;
                console.log("maxDist", maxDist);
            }
        }

        // Point calculation - distance from the correct solution
        for (const pa of playerAnswers) {
            let points;
            if(maxDist === 0 && pa.answer !== "") {
                points = answerScore; // if all correct: full points for everybody who answered
            } else {
                if(pa.answer === "") {
                    points = 0; // no points for empty answers
                } else {
                    // point calculation
                    const dist = distMap.get(pa);
                    const playerPointRatio = 1 - (dist / maxDist);
                    points = Math.round(playerPointRatio * answerScore);
                }
            }

            ret.push({ playerId: pa.playerId, points });
        }

        return ret;
    }
};
