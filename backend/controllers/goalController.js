const Goal = require('../models/Goal');

exports.getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user.id });
    res.json(goals);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.createGoal = async (req, res) => {
  try {
    const { title } = req.body;
    const goal = new Goal({
      title,
      user: req.user.id
    });
    await goal.save();
    res.status(201).json(goal);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.updateGoal = async (req, res) => {
  try {
    const updates = req.body;
    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      updates,
      { new: true }
    );
    if (!goal) return res.status(404).json({ msg: 'Goal not found' });
    res.json(goal);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!goal) return res.status(404).json({ msg: 'Goal not found' });
    res.json({ msg: 'Goal deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};
