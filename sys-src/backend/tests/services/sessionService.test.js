require('dotenv').config();
const sessionService = require('../../src/services/sessionService');
const Session = require('../../src/models/Session')
const mongoose = require('../../src/mongooseClient');


const { MongoMemoryServer } = require('mongodb-memory-server');
let mongo;
beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
    const uri = mongo.getUri();
    mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.error('MongoDB Error:', err));

}, 20000);

test.each([
    ['testUser'],
    ['anotherTestUser']
])('Create Session for %s', async (playerName) => {
    const session = await SessionService.createNew();
    await session.save();
    // check return values
    expect(session).toHaveProperty('code');
    expect(session).toHaveProperty('players');
    expect(session).toHaveProperty('status');
    expect(session).toHaveProperty('askedQuestions');

    // check if session has been added to database
    const dbSession = await Session.findOne({ code: session.code });
    expect(dbSession).not.toBeNull();
    expect(dbSession.code).toBe(session.code);
});


test.each([
    ['testJoin'],
    ['testJoinUser']
])('Join Session for %s', async (playerName) => {
    const session = await SessionService.createNew();
    const player = await session.join(playerName);
    await session.save();
    // check return values

    expect(player).toHaveProperty('sessionId');
    expect(player).toHaveProperty('playerId');
    expect(player).toHaveProperty('playerName');
    expect(player.playerName).toBe(playerName);

    // check if session has been added to database and user has been added
    const dbSession = await Session.findOne({ code: session.code });
    expect(dbSession).not.toBeNull();
    expect(dbSession.players[0].name).toBe(playerName);
});

test.each([
    ['testUser'],
    ['anotherTestUser']
])('Same name for %s', async (playerName) => {
    const session = await SessionService.createNew();
    await session.join(playerName); 
    await expect(session.join(playerName))
        .rejects
        .toThrow('Username is already in use');

});


test.each([
    ['active'],
    ['ended']
])('Update Session State to %s', async (state) => {
    const VALID_STATES = Session.schema.path('status').enumValues;

    const session = await SessionService.createNew();
    await session.join('ExampleHost');
    expect(session.status).toBe('waiting')
    if (VALID_STATES.includes(state)) {
        session.updateState(state);
        expect(session.status).toBe(state)
    } else {
        await expect(session.updateState(state))
        .rejects
        .toThrow('Invalid session state');
    }
});



test('Unallowed state transfer (waiting -> active | no players in session)', async () => {
    const session = await SessionService.createNew();
    
    expect(session.status).toBe('waiting');

    await expect(session.updateState('active'))
        .rejects
        .toThrow('Empty session cannot be started');
});

test('Unallowed state transfer (active -> waiting)', async () => {
    const session = await SessionService.createNew();


    await session.join('AnotherPlayer');
    await session.updateState('active');

    await expect(session.updateState('waiting'))
        .rejects
        .toThrow('Cannot reset running session to waiting');
});

test('Clean up session %s', async () => {
    const session = await SessionService.createNew();
    await session.save()
    const dbSession = await Session.findOne({ code: session.code });
    expect(dbSession).not.toBeNull();

    await session.delete();
    const dbSessiondeleted = await Session.findOne({ code: session.code });
    expect(dbSessiondeleted).toBeNull();
});



afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await mongo.stop();
}, 20000);
