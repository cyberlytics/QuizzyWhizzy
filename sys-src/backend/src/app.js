const express=require('express');
const mongoose = require('mongoose');

const sessionRoutes = require('./routes/sessionRoutes');

const connection_string = process.env.DATABASE_CONNECTION_STRING;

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