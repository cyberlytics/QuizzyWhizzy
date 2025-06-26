const Session = require('../models/Session')
const { v4: uuidv4 } = require('uuid');

class SessionService {
    constructor(data) {
        this.mongoose_session = data;
    }
    // generate a new session code that is not yet used by an active session
    static async generate_code() {
        const generateSixDigitCode = () => {
            return Math.floor(100000 + Math.random() * 900000).toString();
        };
        
        var code;
        var exists = true;
        
        while (exists) {
            code = generateSixDigitCode();
            exists = await Session.exists({
            code,
            status: { $in: ['active', 'waiting'] }
            });
        }
        
        return code;
    }

    // create new session object
    static async createNew() {
        const code = await this.generate_code();
        console.log("New code generated: ", code);
        const session = new Session({
            code,
            players: [],
            askedQuestions: [],
            status: 'waiting'
        });
        await session.save();
        return new SessionService(session);
    }

    // load session by code
    static async getByCode(code) {
        const session = await Session.findOne({ code });
        if (!session) {
            throw new Error(`Session ${code} not found`);
        }
        return new SessionService(session);
    }
    
    // join new player to session and create new id
    async join(playerName, playerStatus = 'player') {
        const VALID_STATES = Session.schema.path('players.status').enumValues;
        if (!VALID_STATES.includes(playerStatus)){
            throw new Error('Invalid player status');
        }
        if (this.mongoose_session.status != 'waiting') {
            throw new Error('Cannot join running session')
        }
        if (!playerName || typeof playerName !== 'string') {
            throw new Error('Invalid player name');
        }

        if (this.mongoose_session.players.some(p => p.name === playerName)) {
            throw new Error('Username is already in use');
        }

        const playerId = uuidv4();
        this.mongoose_session.players.push({ playerId, name: playerName, status: playerStatus, points: 0 });
        await this.save();
        return {"sessionId": this.mongoose_session.code, "playerId": playerId, "playerName": playerName, role: playerStatus};
    }
    
    // change state of session
    async updateState(state) {
        if (this.mongoose_session.players.length === 0 && state == 'active') {
            throw new Error('Empty session cannot be started')
        }

        if (this.mongoose_session.status == 'active' && state == 'waiting'){
            throw new Error('Cannot reset running session to waiting')
        }
    
        const VALID_STATES = Session.schema.path('status').enumValues;
    

        if (!VALID_STATES.includes(state)) {
            throw new Error('Invalid session state');
        }

        this.mongoose_session.status = state;
    }

    
    async addQuestionToHistory(questionId) {
        this.mongoose_session.askedQuestions.push({ questionId, answers: [] });
        
        await this.save();
        return true;
    }
    
    // add answer of player to question
    async addAnswerToQuestion(playerId, answer) {
        const questionIndex = this.mongoose_session.askedQuestions.length - 1;
        const lastQuestion = this.mongoose_session.askedQuestions[questionIndex];
        
        const alreadyAnswered = lastQuestion.answers.some(a => a.playerId === playerId);
        if (alreadyAnswered) {
            console.log(`Player ${playerId} has already answered.`);
            return false;
        }
        console.log("Adding answer:", { playerId, answer });
        await Session.findByIdAndUpdate(this.mongoose_session._id, {
            $push: {
                [`askedQuestions.${questionIndex}.answers`]: {
                    playerId,
                    answer,
                    isCorrect: false,
                    points: 0
                }
            }
        });
        this.mongoose_session = await Session.findById(this.mongoose_session._id);
        return true;
    }
    
    static async deleteFinishedSessions() {
        const thirtyMinutes = new Date(Date.now() - 30 * 60 * 1000);
        const result = await Session.deleteMany({
            status: 'ended',
            updatedAt: { $lt: thirtyMinutes }
        });
        
        return result.deletedCount;
    }

    async updatePoints(playerId, points, isCorrect) {
        const lastAsked = this.mongoose_session.askedQuestions[this.mongoose_session.askedQuestions.length - 1];
    
        console.log("DEBUG: playerId to find:", playerId);
        console.log("DEBUG: all answers in lastAsked:", JSON.stringify(lastAsked.answers, null, 2));
        console.log("Data: ", points, isCorrect);
        const playerAnswer = lastAsked.answers.find(a => a.playerId === playerId);
        
        const player = this.mongoose_session.players.find(p => p.playerId === playerId);
        
        if (!playerAnswer) {
            throw new Error('Answer from player not found.');
        }
        
        if (!player) {
            throw new Error('Player not found.');
        }

        playerAnswer.isCorrect = isCorrect;
        playerAnswer.points = points;
        player.points = (player.points || 0) + points;

        
        await this.save()
    }
    
    // extract answers of active question
    async get_answers() {
        const lastAsked = this.mongoose_session.askedQuestions[this.mongoose_session.askedQuestions.length - 1];
        const answers = lastAsked.answers.map(a => a.toObject());
        
        const playerMap = new Map(
            this.mongoose_session.players.map(p => [p.playerId, p.name])
        );
        
        const answersWithPlayername = answers.map(a => ({
            ...a,
            name: playerMap.get(a.playerId)
        }));
        
        console.log("answer:" + JSON.stringify(answersWithPlayername, null, 2));
        return answersWithPlayername;
    }

    async removePlayer(playerId) {
        this.mongoose_session.players = this.mongoose_session.players.filter(p => p.playerId !== playerId);
        
        this.mongoose_session.askedQuestions.forEach(q => {
            q.answers = q.answers.filter(a => a.playerId !== playerId);
        });
        
        await this.save();
    }

    get length() {
        return this.mongoose_session.askedQuestions.length;
    }
    
    async save() {
        await this.mongoose_session.save();
    }
    
    get status() {
        return this.mongoose_session.status;
    }

    async delete() {
        await this.mongoose_session.deleteOne();
    }

    get code() {
        return this.mongoose_session.code;
    }

    get players() {
        return this.mongoose_session.players;
    }

    get player_names() {
        return this.mongoose_session.players.map(p => p.name);
    }

    get status() {
        return this.mongoose_session.status;
    }

    get askedQuestions() {
        return this.mongoose_session.askedQuestions;
    }

    // check if all players have answered
    get allAnswered() {
        return this.mongoose_session.askedQuestions[this.mongoose_session.askedQuestions.length - 1]?.answers.length === this.mongoose_session.players.length;
    }

    // get the active question
    get activeQuestion() {
        return this.mongoose_session.askedQuestions[this.mongoose_session.askedQuestions.length - 1];
    }
}

module.exports = SessionService;