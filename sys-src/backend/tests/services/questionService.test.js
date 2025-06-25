const QuestionService = require('../../src/services/questionService');
const SessionService = require('../../src/services/sessionService');
const Question = require('../../src/models/Question');
const Session = require('../../src/models/Session');

const mongoose = require('../../src/mongooseClient');
const { MongoMemoryServer } = require('mongodb-memory-server');
let mongo;

const createMockQuestion = async (type) => {
    if (!type) {
        type = 'multiple-choice'
    }
    const question = new Question({
        questionText: 'Was ist die Hauptstadt von Frankreich?',
        type: type,
        options: [
            { text: 'Paris', value: 'paris' },
            { text: 'Berlin', value: 'berlin' }
        ],
        correctAnswers: ['paris'],
        settings: {}
    });
    return await question.save();
};

beforeEach(async () => {
    mongo = await MongoMemoryServer.create();
    const uri = mongo.getUri();

    await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.error('MongoDB Error:', err));
}, 20000);

test('Get new question for session', async () => {
    const newquestion = await createMockQuestion();
    const question = await QuestionService.getNextQuestion([]);
    console.log(question);
    expect(question._id.toString()).toBe(newquestion._id.toString());
});

test('Get second question for session', async () => {
    const session = await SessionService.createNew();
    const newquestion = await createMockQuestion();
    const question = await QuestionService.getNextQuestion(session.askedQuestions);
    await session.addQuestionToHistory(question._id);
    const newquestion2 = await createMockQuestion();
    const nextquestion = await QuestionService.getNextQuestion(session.askedQuestions);

    expect(question._id.toString()).toBe(newquestion._id.toString());
    expect(nextquestion._id.toString()).toBe(newquestion2._id.toString());
    expect(nextquestion._id.toString()).not.toBe(newquestion._id.toString());
});

test.each([
    ['multiple-choice'],
    // ['freetext'] // not yet implemented => Error
])('Get question type', async (type) => {
    const newquestion = await createMockQuestion(type);
    const question = await QuestionService.getQuestionById(newquestion._id);
    expect(question.type).toBe(type);
});


afterEach(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await mongo.stop();
}, 20000);