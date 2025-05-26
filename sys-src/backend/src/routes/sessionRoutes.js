const express = require('express');
const router = express.Router();
const sessionController = require('../controllers/sessionController')

router.post('/create', sessionController.createSession);
router.post('/join', sessionController.joinSession);

module.exports = router;