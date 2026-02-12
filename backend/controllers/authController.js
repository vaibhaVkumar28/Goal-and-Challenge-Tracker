const User = require('../models/User');
const jwt = require('jsonwebtoken');
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const normalizedEmail = (email || '').trim().toLowerCase();
    const emailRegex = new RegExp(`^${escapeRegex(normalizedEmail)}$`, 'i');
    let user = await User.findOne({ email: emailRegex });
    if (user) return res.status(400).json({ msg: 'User already exists' });
    user = new User({ name: (name || '').trim(), email: normalizedEmail, password });
    await user.save();
    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, avatar: user.avatar, level: user.level, streak: user.streak, points: user.points } });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = (email || '').trim().toLowerCase();
    const emailRegex = new RegExp(`^${escapeRegex(normalizedEmail)}$`, 'i');
    const user = await User.findOne({ email: emailRegex });
    if (!user) return res.status(400).json({ msg: 'Invalid credentials' });
    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });
    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, avatar: user.avatar, level: user.level, streak: user.streak, points: user.points } });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};
