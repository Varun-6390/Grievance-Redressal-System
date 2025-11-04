const Answer = require('../models/Answer')
const Question = require('../models/Question')
const express=require('express');
const router=express.Router();

router.post('/question', async(req,res)=>{
    const rslt = await new Question(req.body);
    rslt.save();
    return res.json("Question Added Successfully") 
})

router.get('/',async(req,res)=>{
    const rslt = await Question.find().populate('userId');
    return res.json(rslt);
})
// answer
router.post('/answer',async(req,res)=>{
    const rslt = await new Answer(req.body)  
    rslt.save();
    return res.json("Added Successfully")
})

router.get('/answer/:id',async(req,res)=>{
    const rslt = await Answer.find({question:req.params.id}).populate('userId').populate('question')
    return res.json(rslt);
})


module.exports = router