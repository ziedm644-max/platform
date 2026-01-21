const router = require('express').Router();
const { createCourse, getCourses, addLesson } = require('../controllers/course.controller');
const { verifyToken } = require('../middleware/auth.middleware');

router.post('/', verifyToken, createCourse);
router.get('/', getCourses);
router.post('/lesson', verifyToken, addLesson);

module.exports = router;
