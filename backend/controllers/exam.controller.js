const Exam = require('../models/Exam');
const Result = require('../models/Result');
const { generateCode } = require('../utils/generateCode');

exports.createExam = async (req,res) => {
    const { title, courseId, questions, duration } = req.body;
    try {
        const code = generateCode(6); // كود فريد 6 خانات
        const exam = new Exam({ title, course: courseId, questions, duration, code });
        await exam.save();
        res.status(201).json(exam);
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};

exports.submitExam = async (req,res) => {
    const { examId, answers } = req.body;
    try {
        const exam = await Exam.findById(examId);
        if(!exam) return res.status(404).json({ error: 'Exam not found ❌' });

        let score = 0;
        const results = exam.questions.map((q,i) => {
            const correct = q.answer;
            const selected = answers[i] || '';
            if(selected === correct) score++;
            return { question: q.question, selected, correct };
        });

        const result = new Result({
            exam: examId,
            student: req.user.id,
            score,
            answers: results
        });
        await result.save();

        res.json({ score, total: exam.questions.length });
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getExamByCode = async (req,res) => {
    const { code } = req.params;
    try {
        const exam = await Exam.findOne({ code }).populate('course', 'title');
        if(!exam) return res.status(404).json({ error: 'Exam not found ❌' });
        res.json(exam);
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};
