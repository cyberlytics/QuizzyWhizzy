// scripts/import-questions.js
require('dotenv').config()
const mongoose = require('../backend/src/mongooseClient');

const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');

// importing the question model used in the backend
const Question = require('../backend/src/models/Question');

console.log('.env loaded:', process.env.DATABASE_CONNECTION_STRING);
const MONGO_URI = process.env.DATABASE_CONNECTION_STRING;

async function run() {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected');

    const questions = [];

    // path to csv file with questions
    const csvPath = path.join(__dirname, './questions.csv');

    await new Promise((resolve, reject) => {
        fs.createReadStream(csvPath)
            .pipe(csv())
            .on('data', (row) => {
                try {
                    const options = row.options ? row.options.split(';').map(opt => {
                        const text = opt.trim();
                        return { text, value: text.toLowerCase().replace(/\s+/g, '_') };
                    }) : [];

                    const correctAnswers = row.correctAnswers ? row.correctAnswers.split(';').map(s => s.trim()) : [];
                    const acceptedAnswers = row.acceptedAnswers ? row.acceptedAnswers.split(';').map(s => s.trim()) : [];

                    questions.push({
                        questionText: row.question,
                        questionMedia: row.questionMedia || null,
                        type: row.type,
                        options,
                        correctAnswers,
                        acceptedAnswers
                    });
                } catch (err) {
                    console.error('Error while parsing:', err.message);
                }
            })
            .on('end', resolve)
            .on('error', reject);
    });

    console.log('Questions count:', questions.length);
    console.log('First question:', questions[0]);
    console.log('Starting insert...');


    try {
        const inserted = await Question.insertMany(questions, { ordered: false });
        console.log(`${inserted.length} questions inserted successfully`);
    } catch (err) {
        console.error('Error while inserting:', err.message);
    } finally {
        await mongoose.disconnect();
        console.log('Connection closed');
    }
}


run();
