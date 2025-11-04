const Courses = require('../models/Course')
const Branch = require('../models/Branch')
const User = require('../models/User')
const Department = require('../models/Department')
const Session = require('../models/Session')
const College = require('../models/College')
const Complaints = require('../models/Complaint')
const Question=require('../models/Question')

const express = require('express')
const router = express.Router();

router.get('/', async (req, res) => {
    const user = await User.countDocuments()
    const course = await Courses.countDocuments()
    const branch = await Branch.countDocuments()
    const department = await Department.countDocuments()
    const session = await Session.countDocuments()
    const college = await College.countDocuments()
    const TotalComplaint = await Complaints.countDocuments()
    const PendingComplaint = await Complaints.countDocuments({ status: 'P' })
    const NotProcessedComplaint = await Complaints.countDocuments({ status: 'N' })
    const SolvedComplaint = await Complaints.countDocuments({ status: 'S' })
    const QuestionAsked=await Question.countDocuments()
    return res.json({ user: user, course: course, branch: branch, department: department, session: session, college: college, TotalComplaint: TotalComplaint, PendingComplaint: PendingComplaint, NotProcessedComplaint: NotProcessedComplaint, SolvedComplaint: SolvedComplaint,QuestionAsked:QuestionAsked })
})

module.exports = router