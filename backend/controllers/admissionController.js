const { Admission, Scholar, User } = require('../models');
const { v4: uuidv4 } = require('uuid');

// Create a new admission (with optional PDF upload)
exports.createAdmission = async (req, res) => {
	try{
		const userId = req.user && req.user.id;
		if(!userId) return res.status(401).json({ error: 'Unauthenticated' });
		const { department, researchArea, guidePreference } = req.body;
		let proposalFile = null;
		if(req.file) proposalFile = `/uploads/${req.file.filename}`;

		// Ensure scholar exists (or create minimal scholar entry)
		let scholar = await Scholar.findOne({ where: { userId } });
		if(!scholar){
			scholar = await Scholar.create({ id: uuidv4(), userId });
		}

		const admission = await Admission.create({
			id: uuidv4(),
			scholarId: scholar.id,
			department,
			researchArea,
			guidePreference,
			proposalFile,
			status: 'Pending'
		});
		res.status(201).json({ admission });
	}catch(err){ console.error(err); res.status(500).json({ error: 'server error' }); }
};

// Get all admissions (with optional pagination)
exports.getAllAdmissions = async (req, res) => {
	try{
		const admissions = await Admission.findAll({ order: [['createdAt','DESC']], limit: 1000 });
		res.json({ admissions });
	}catch(err){ console.error(err); res.status(500).json({ error: 'server error' }); }
};

// Get admission by id
exports.getAdmissionById = async (req, res) => {
	try{
		const { id } = req.params;
		const admission = await Admission.findByPk(id);
		if(!admission) return res.status(404).json({ error: 'Not found' });
		res.json({ admission });
	}catch(err){ console.error(err); res.status(500).json({ error: 'server error' }); }
};

// Update admission status (Approve/Reject) - role protected in routes
exports.updateAdmissionStatus = async (req, res) => {
	try{
		const { id } = req.params;
		const { status } = req.body;
		if(!['Pending','Approved','Rejected'].includes(status)) return res.status(400).json({ error: 'Invalid status' });
		const admission = await Admission.findByPk(id);
		if(!admission) return res.status(404).json({ error: 'Not found' });
		admission.status = status;
		await admission.save();
		res.json({ admission });
	}catch(err){ console.error(err); res.status(500).json({ error: 'server error' }); }
};

// Delete admission
exports.deleteAdmission = async (req, res) => {
	try{
		const { id } = req.params;
		const admission = await Admission.findByPk(id);
		if(!admission) return res.status(404).json({ error: 'Not found' });
		await admission.destroy();
		res.json({ message: 'Deleted' });
	}catch(err){ console.error(err); res.status(500).json({ error: 'server error' }); }
};

// Backwards-compatible: get status for current user
exports.getStatus = async (req, res) => {
	try{
		const userId = req.user && req.user.id;
		if(!userId) return res.status(401).json({ error: 'Unauthenticated' });
		const scholar = await Scholar.findOne({ where: { userId } });
		if(!scholar) return res.json({ status: 'no_profile' });
		const admission = await Admission.findOne({ where: { scholarId: scholar.id }, order: [['createdAt','DESC']] });
		res.json({ scholar, admission });
	}catch(err){ console.error(err); res.status(500).json({ error: 'server error' }); }
};

