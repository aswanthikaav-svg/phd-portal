const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/scholarController');

router.get('/', ctrl.list);

module.exports = router;
