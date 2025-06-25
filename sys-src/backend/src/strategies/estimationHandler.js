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

        // Maximal moegliche Punktzahl
        const answerScore = 100;

        // Punktzahlen berechnen

        // alle Antworten erfassen und mit richtiger Loesung vergleichen
        const ret = [];
        const distMap = new Map();
        let maxDist = 0;

        for (const pa of playerAnswers) {
            // Leere / nicht abgegebene Antworten nicht zaehlen
            if(pa.answer === "") {
                continue;
            }
            const dist = Math.abs(Number(pa.answer) - Number(question.correctAnswers));
            distMap.set(pa, dist);
            // groesste Abweichung erfassen, damit diese keine Punkte bekommt
            if(dist > maxDist) {
                maxDist = dist;
                console.log("maxDist", maxDist);
            }
        }

        // Punkteberechnung - Verhaeltnis, Abstand von der richtigen Loesung
        for (const pa of playerAnswers) {
            let points;
            if(maxDist === 0 && pa.answer !== "") {
                points = answerScore; // wenn alle richtig: jeder (der geantwortet hat) kriegt volle Punktzahl
            } else {
                if(pa.answer === "") {
                    points = 0; // keine Punkte fuer leere Antworten
                } else {
                    // Punkteberechnung
                    const dist = distMap.get(pa);
                    const playerPointRatio = 1 - (dist / maxDist);
                    points = Math.round(playerPointRatio * answerScore);
                }
            }
            // passendes Format
            ret.push({ playerId: pa.playerId, points });
        }

        return ret;
    }
};
