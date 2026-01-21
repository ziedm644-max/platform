const router = require('express').Router();
const { createExam, submitExam, getExamByCode } = require('../controllers/exam.controller');
const { verifyToken } = require('../middleware/auth.middleware');

router.post('/', verifyToken, createExam);
router.post('/submit', verifyToken, submitExam);
router.get('/:code', getExamByCode);

module.exports = router;
