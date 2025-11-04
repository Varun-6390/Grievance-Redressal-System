const Clg = require('../models/College');
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    const clg = await Clg.find();
    return res.json(clg);
})

router.post('/', async (req, res) => {
    const clg = await new Clg(req.body);
    clg.save();
    return res.json("register successfully");
})

router.delete('/:id', async (req, res) => {
    const clg = await Clg.findByIdAndDelete(req.params.id);
    return res.json("Deleted Successfully");
})

router.put('/:id', async (req, res) => {
    const clg = await Clg.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return res.json(clg);
})

module.exports = router;