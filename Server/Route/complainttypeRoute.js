const ComplaintType = require('../models/ComplaintType');
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    const CompType = await ComplaintType.find();
    return res.json(CompType);
})

router.post('/', async (req, res) => {
    const CompType = await new ComplaintType(req.body);
    CompType.save();
    return res.json("register successfully");
})

router.delete('/:id', async (req, res) => {
    const CompType = await ComplaintType.findByIdAndDelete(req.params.id);
    return res.json("Deleted Successfully");
})

router.put('/:id', async (req, res) => {
    const CompType = await ComplaintType.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return res.json(CompType);
})

module.exports = router;