const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');

exports.register = async (req,res) => {
    const { name, email, password, role } = req.body;
    try {
        const hashed = await bcrypt.hash(password, 10);
        const user = new User({ name, email, password: hashed, role });
        await user.save();
        res.status(201).json({ message: 'User registered ✅' });
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};

exports.login = async (req,res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if(!user) return res.status(400).json({ error: 'User not found ❌' });

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(400).json({ error: 'Invalid credentials ❌' });

        const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
        res.json({ token, role: user.role });
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};
