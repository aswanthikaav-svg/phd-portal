const express = require('express');
const router = express.Router();
const admission = require('../controllers/admissionController');
const auth = require('../middleware/auth');
const roleAuth = require('../middleware/roleAuth');
const multer = require('multer');
const fs = require('fs');

// Multer storage for proposals
const proposalsDir = 'uploads/proposals';
if(!fs.existsSync(proposalsDir)) fs.mkdirSync(proposalsDir, { recursive: true });
const storage = multer.diskStorage({
	destination: (req, file, cb) => cb(null, proposalsDir),
	filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});

const fileFilter = (req, file, cb) => {
	if(file.mimetype !== 'application/pdf') return cb(new Error('Only PDFs allowed'), false);
	cb(null, true);
};

const upload = multer({ storage, limits: { fileSize: 20 * 1024 * 1024 }, fileFilter });

// Create admission (with optional PDF proposal)
router.post('/', auth, upload.single('proposal'), admission.createAdmission);

// Get all admissions (staff)
router.get('/', auth, roleAuth(['Guide','Dean','Dean Research','Registrar','Vice Chancellor','Research Coordinator']), admission.getAllAdmissions);

// Backwards-compatible: get current user's status
router.get('/status', auth, admission.getStatus);

// Get admission by id
router.get('/:id', auth, roleAuth(['Guide','Dean','Dean Research','Registrar','Vice Chancellor','Research Coordinator']), admission.getAdmissionById);

// Update admission status
router.put('/:id/status', auth, roleAuth(['Dean','Dean Research','Registrar','Vice Chancellor','Research Coordinator']), admission.updateAdmissionStatus);

// Delete admission
router.delete('/:id', auth, roleAuth(['Registrar','Dean','Vice Chancellor']), admission.deleteAdmission);

// Backwards-compatible route to get current user's status
router.get('/status/me', auth, admission.getStatus);

module.exports = router;
