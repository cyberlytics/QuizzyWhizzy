// handling for who-would-rather questions
module.exports = {
    type: 'who-would-rather',
    needsAllAnswers: true,
    // validation
    //TODO: validation
    validate: (question, answer) => {
        return true;
    },
    evaluate: (question, answers) => {
        const counts = {};
    
        for (const ans of answers) {
            const answer = ans.answer.toString();
            counts[answer] = (counts[answer] || 0) + 1;
        }
    
        const ret = [];
    
        for (const evaluation of answers) {
            const factor = counts[evaluation.answer.toString()];
            const points = factor > 1 ? factor - 1 : 0;
            ret.push({ playerId: evaluation.playerId, points });
        }
        console.log("ret: "+ret);
        return ret;
    }
};
