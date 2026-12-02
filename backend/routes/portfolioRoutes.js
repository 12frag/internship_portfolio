const express = require('express');
const { getPortfolio, seedPortfolio } = require('../controllers/portfolioController');

const router = express.Router();

router.get('/', getPortfolio);
router.post('/seed', seedPortfolio);

module.exports = router;

