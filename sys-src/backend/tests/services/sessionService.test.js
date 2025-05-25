const sessionService = require('../../src/services/sessionService');
const Session = require('../../src/models/Session')
const mongoose = require('mongoose');


const connection_string = process.env.DATABASE_CONNECTION_STRING;

beforeAll(async () => {
    const connection_string = process.env.DATABASE_CONNECTION_STRING;

    mongoose.connect(connection_string, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log('MongoDB verbunden'))
    .catch((err) => console.error('MongoDB Fehler:', err));

});

test.each([
    ['testUser'],
    ['anotherTestUser']
])('Create Session für %s', async (playerName) => {
    const session = await sessionService.createSession(playerName);

    console.log(session)
    // check return values
    expect(session).toHaveProperty('sessionId');
    expect(session).toHaveProperty('playerId');
    expect(session).toHaveProperty('playerName');
    expect(session.playerName).toBe(playerName);

    // check if session has been added to database
    const dbSession = await Session.findOne({ code: session.sessionId });
    console.log(dbSession)
    expect(dbSession).not.toBeNull();
    expect(dbSession.players[0].name).toBe(playerName);
});



afterAll(async () => {
    await mongoose.disconnect();
});
