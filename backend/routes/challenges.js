const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getChallenges, createChallenge, updateChallenge, deleteChallenge, uploadProof } = require('../controllers/challengeController');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

router.get('/', auth, getChallenges);
router.post('/', auth, createChallenge);
router.put('/:id', auth, updateChallenge);
router.delete('/:id', auth, deleteChallenge);
router.post('/:id/upload', auth, upload.single('image'), uploadProof);

module.exports = router;
