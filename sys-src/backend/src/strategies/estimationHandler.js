// handling for estimation questions
module.exports = {
    type: 'estimation',
    needsAllAnswers: true,
    // validation
    validate: (question, playerAnswers) => {
        // in jeder Antwort ueberpruefen, ob es eine Zahl ist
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
        // playerAnswers = Session Model, askedQuestions/answers

        // Maximal moegliche Punktzahl
        const answerScore = 100;

        // Punktzahlen berechnen
        // TODO: Nicht abgegebene Antworten rausnehmen?

        // alle Antworten erfassen und mit richtiger Loesung vergleichen
        const ret = [];
        const distMap = new Map();
        let maxDist = 0;

        for (const pa of playerAnswers) {
            const dist = Math.abs(pa.answer - Number(question.correctAnswer));
            distMap.set(pa, dist);
            // groesste Abweichung erfassen, damit diese am wenigsten Punkte bekommt
            if(dist > maxDist) {
                maxDist = dist;
            }
        }

        // Punkteberechnung - Verhaeltnis, Abstand von der richtigen Loesung
        // TODO evtl.: Optimieren
        for (const pa of playerAnswers) {
            let points;
            if(maxDist === 0) {
                points = answerScore; // wenn alle richtig: jeder kriegt volle Punktzahl
            } else {
                const dist = distMap.get(pa);
                const playerPointRatio = 1 - (dist / maxDist);
                points = Math.round(playerPointRatio * answerScore);
            }
            // passendes Format
            ret.push({ playerId: pa.playerId, points });
        }

        return ret;
    }
};
