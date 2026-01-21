const mongoose = require('mongoose');

const ExamSchema = new mongoose.Schema({
    title: { type: String, required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    questions: [
        {
            question: String,
            options: [String],
            answer: String
        }
    ],
    duration: { type: Number, required: true }, // دقائق
    code: { type: String, unique: true } // كود الدخول للامتحان
});

module.exports = mongoose.model('Exam', ExamSchema);
