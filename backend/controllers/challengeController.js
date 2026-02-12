const cloudinary = require('../utils/cloudinary');
const Challenge = require('../models/Challenge');

exports.getChallenges = async (req, res) => {
  try {
    const challenges = await Challenge.find({ user: req.user.id });
    res.json(challenges);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.createChallenge = async (req, res) => {
  try {
    const { title, description, points } = req.body;
    const challenge = new Challenge({
      title,
      description,
      points,
      user: req.user.id
    });
    await challenge.save();
    res.status(201).json(challenge);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.updateChallenge = async (req, res) => {
  try {
    const updates = req.body;
    const challenge = await Challenge.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      updates,
      { new: true }
    );
    if (!challenge) return res.status(404).json({ msg: 'Challenge not found' });
    res.json(challenge);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.deleteChallenge = async (req, res) => {
  try {
    const challenge = await Challenge.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!challenge) return res.status(404).json({ msg: 'Challenge not found' });
    res.json({ msg: 'Challenge deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.uploadProof = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: 'No file uploaded' });
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: 'challenge_proofs',
    });
    const challenge = await Challenge.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { proofImage: result.secure_url },
      { new: true }
    );
    if (!challenge) return res.status(404).json({ msg: 'Challenge not found' });
    res.json(challenge);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};
