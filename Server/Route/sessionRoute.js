const Session = require('../models/Session');
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    const session = await Session.find();
    return res.json(session);
})

router.post('/', async (req, res) => {
    const session = await new Session(req.body);
    session.save();
    return res.json("Registered Successfully")
})

router.delete('/:id', async (req, res) => {
    const session = await Session.findByIdAndDelete(req.params.id);
    return res.json("Deleted Successfully");
})

router.put('/:id', async (req, res) => {
    const session = await Session.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return res.json(session);
})

module.exports = router;