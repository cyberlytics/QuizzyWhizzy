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
    const session = await SessionService.createNew();
    const question = await createMockQuestion();
    const nextQuestion = await questionService.getNextQuestion(session.askedQuestions);

    expect(nextQuestion._id.toString()).toBe(question._id.toString());
});

test('Get second question for session', async () => {
    const session = await SessionService.createNew();
    const question = await createMockQuestion();
    const nextQuestion = await questionService.getNextQuestion(session.askedQuestions);
    await session.addQuestionToHistory(question._id);
    const question2 = await createMockQuestion();
    const newNextQuestion = await questionService.getNextQuestion(session.askedQuestions);
    Question.find().then(questions => console.log(questions));


    expect(nextQuestion._id.toString()).toBe(question._id.toString());
    expect(newNextQuestion._id.toString()).toBe(question2._id.toString());
    expect(newNextQuestion._id.toString()).not.toBe(question._id.toString());
});

test.each([
    ['multiple-choice'],
    ['freetext']
])('Get question type', async (type) => {
    const question = await createMockQuestion(type);
    const returned_type = await questionService.getQuestionType(question._id);
    expect(returned_type).toBe(type);
});


afterEach(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await mongo.stop();
}, 20000);