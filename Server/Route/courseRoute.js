const Course = require('../models/Course');
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    const course = await Course.find();
    return res.json(course);
})

router.post('/', async (req, res) => {
    const course = await new Course(req.body);
    course.save();
    return res.json("register successfully");
})

router.delete('/:id', async (req, res) => {
    const course = await Course.findByIdAndDelete(req.params.id);
    return res.json("Deleted Successfully");
})

router.put('/:id', async (req, res) => {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return res.json(course);
})

module.exports = router;