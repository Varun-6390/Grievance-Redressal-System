const Complaints = require('../models/Complaint')

const express = require('express')
const router = express.Router();

router.get('/:id', async (req, res) => {
    const PendingComplaint = await Complaints.countDocuments({ status: 'P' })
    const NotProcessedComplaint = await Complaints.countDocuments({ status: 'N' })
    const SolvedComplaint = await Complaints.countDocuments({ status: 'S' })
    return res.json({PendingComplaint: PendingComplaint, NotProcessedComplaint: NotProcessedComplaint, SolvedComplaint: SolvedComplaint})
})

module.exports = router