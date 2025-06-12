require('dotenv').config();
const sessionService = require('../../src/services/sessionService');
const Session = require('../../src/models/Session')
const mongoose = require('mongoose');



beforeAll(async () => {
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

});

test.each([
    ['testUser'],
    ['anotherTestUser']
])('Create Session for %s', async (playerName) => {
    const session = await sessionService.createSession(playerName);
    // check return values
    expect(session).toHaveProperty('code');
    expect(session).toHaveProperty('players');
    expect(session).toHaveProperty('status');

    // check if session has been added to database
    const dbSession = await Session.findOne({ code: session.code });
    expect(dbSession).not.toBeNull();
    expect(dbSession.code).toBe(session.code);
});


test.each([
    ['testJoin'],
    ['testJoinUser']
])('Join Session for %s', async (playerName) => {
    const session = await sessionService.createSession();
    const session_join = await sessionService.joinSession(session.code, playerName);

    // check return values
    expect(session_join.sessionId).toBe(session.code);
    expect(session_join).toHaveProperty('sessionId');
    expect(session_join).toHaveProperty('playerId');
    expect(session_join).toHaveProperty('playerName');
    expect(session_join.playerName).toBe(playerName);

    // check if session has been added to database and user has been added
    const dbSession = await Session.findOne({ code: session.code });
    expect(dbSession).not.toBeNull();
    expect(dbSession.players[0].name).toBe(playerName);
});

test.each([
    ['testUser'],
    ['anotherTestUser']
])('Same name for %s', async (playerName) => {
    const session = await sessionService.createSession();
    await sessionService.joinSession(session.code, playerName); 
    await expect(sessionService.joinSession(session.code, playerName))
        .rejects
        .toThrow('Username is already in use');

});


test.each([
    ['active'],
    ['ended']
])('Update Session State to %s', async (state) => {
    const VALID_STATES = Session.schema.path('status').enumValues;

    const session = await sessionService.createSession();
    await sessionService.joinSession(session.code, 'ExampleHost');
    expect(session.status).toBe('waiting')
    if (VALID_STATES.includes(state)) {
        const updatedSession = await sessionService.updateSessionState(session.code, state);
        expect(updatedSession).toBeInstanceOf(Session);
        expect(updatedSession.status).toBe(state)
    } else {
        await expect(sessionService.updateSessionState(session.code, state))
        .rejects
        .toThrow('Invalid session state');
    }
});



test('Unallowed state transfer (waiting -> active | no players in session)', async () => {
    const session = await sessionService.createSession();
    
    expect(session.status).toBe('waiting');

    await expect(sessionService.updateSessionState(session.code, 'active'))
        .rejects
        .toThrow('Empty session cannot be started');
});

test('Unallowed state transfer (active -> waiting)', async () => {
    const session = await sessionService.createSession('HostUser');

    await sessionService.joinSession(session.code, 'AnotherPlayer');
    await sessionService.updateSessionState(session.code, 'active');

    await expect(sessionService.updateSessionState(session.code, 'waiting'))
        .rejects
        .toThrow('Cannot reset running session to waiting');
});

test('Clean up session %s', async () => {
    const session = await sessionService.createSession();
    const dbSession = await Session.findOne({ code: session.code });
    expect(dbSession).not.toBeNull();

    const deleted = await sessionService.deleteSession(session.code);
    expect(deleted).toBe(true);
    const dbSessiondeleted = await Session.findOne({ code: session.code });
    expect(dbSessiondeleted).toBeNull();
});



afterAll(async () => {
    await mongoose.disconnect();
});
