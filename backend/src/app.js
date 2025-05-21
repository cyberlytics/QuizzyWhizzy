const express=require('express');
const mongoose = require('mongoose');
const connection_string = process.env.DATABASE_CONNECTION_STRING;

mongoose.connect(connection_string, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB verbunden'))
.catch((err) => console.error('MongoDB Fehler:', err));

const app=express();

const port=5000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.get("/session", (request, response) => {
  const status = {
    "Status": "Running"
  };

  response.send(status);
});

module.exports = app;