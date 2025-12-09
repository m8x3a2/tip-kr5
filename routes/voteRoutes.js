 const express = require('express');
const router = express.Router();
const { getCandidates, voteForCandidate, addCandidate } = require('../controllers/voteController');

// Маршрут для получения списка (GET)
router.get('/candidates', getCandidates);

// Маршрут для голосования по ID (POST)
router.post('/vote/:id', voteForCandidate);

// Маршрут для добавления варианта (POST)
router.post('/add', addCandidate);

module.exports = router;