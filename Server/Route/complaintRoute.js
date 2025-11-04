const Complaint= require('../models/Complaint');
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    const complaint = await Complaint.find().populate({
        path:"userId",
        populate:[
            {path:"department"},
            {path:"college"},
            // {path:"course"},
        ],
       
    });
    return res.json(complaint);
})

// for processed 
router.get('/processed', async (req, res) => {
    const complaint = await Complaint.find({status:'N'}).populate({
        path:"userId",
        populate:[
            {path:"department"},
            {path:"college"},
            // {path:"course"},
        ],
       
    });
    return res.json(complaint);
})
// for pending
router.get('/pending', async (req, res) => {
    const complaint = await Complaint.find({status:'P'}).populate({
        path:"userId",
        populate:[
            {path:"department"},
            {path:"college"},
            // {path:"course"},
        ],
       
    });
    return res.json(complaint);
})
// for solved
router.get('/solved', async (req, res) => {
    const complaint = await Complaint.find({status:'S'}).populate({
        path:"userId",
        populate:[
            {path:"department"},
            {path:"college"},
            // {path:"course"},
        ],
       
    });
    return res.json(complaint);
})
router.post('/', async (req, res) => {
    const complaint = await new Complaint(req.body);
    complaint.save();
    return res.json("register successfully");
})

router.delete('/:id', async (req, res) => {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    return res.json("Deleted Successfully");
})

router.put('/:id', async (req, res) => {
    const complaint = await Complaint.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return res.json(complaint);
})
// handle put for processed
router.put('/processed/:id', async (req, res) => {
    const complaint = await Complaint.findByIdAndUpdate(req.params.id, {status:'P'}, { new: true });
    return res.json(complaint);
})
// for pending 
router.put('/pending/:id', async (req, res) => {
    const complaint = await Complaint.findByIdAndUpdate(req.params.id, {status:'S'}, { new: true });
    return res.json(complaint);
})
// for specific user
router.get('/:id', async (req, res) => {
    const {id} = req.params
     
    const complaint = await Complaint.find({userId:id}).populate({
        path:"userId",
        populate:[
            {path:"department"},
            {path:"college"},
            // {path:"course"},
        ],
       
    });
    return res.json(complaint);
})
module.exports = router;