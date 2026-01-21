const Course = require('../models/Course');
const Lesson = require('../models/Lesson');

exports.createCourse = async (req,res) => {
    const { title, description } = req.body;
    try {
        const course = new Course({ title, description, teacher: req.user.id });
        await course.save();
        res.status(201).json(course);
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getCourses = async (req,res) => {
    try {
        const courses = await Course.find().populate('teacher', 'name email');
        res.json(courses);
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};

exports.addLesson = async (req,res) => {
    const { courseId, title, content, videoUrl } = req.body;
    try {
        const lesson = new Lesson({ title, content, videoUrl, course: courseId });
        await lesson.save();

        const course = await Course.findById(courseId);
        course.lessons.push(lesson._id);
        await course.save();

        res.status(201).json(lesson);
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};
