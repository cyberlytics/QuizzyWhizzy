require('dotenv').config();
const express=require('express');
const mongoose = require('mongoose');

const sessionRoutes = require('./routes/sessionRoutes');

const connection_string = process.env.DATABASE_CONNECTION_STRING;

if (typeof connection_string !== 'string' || !connection_string.trim()) {
    throw new Error('DATABASE_CONNECTION_STRING ist nicht gesetzt oder kein gültiger String.');
}

mongoose.connect(connection_string, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB verbunden'))
.catch((err) => console.error('MongoDB Fehler:', err));

const app=express();

app.use(express.json());

app.use('/session', sessionRoutes);

module.exports = app;