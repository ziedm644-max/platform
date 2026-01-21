const mongoose = require('mongoose');

const ResultSchema = new mongoose.Schema({
    exam: { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    score: { type: Number },
    answers: [
        {
            question: String,
            selected: String,
            correct: String
        }
    ]
});

module.exports = mongoose.model('Result', ResultSchema);
