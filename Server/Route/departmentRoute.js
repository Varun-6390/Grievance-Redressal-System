const Dept=require('../models/Department');
const express=require('express');
const router=express.Router();

router.get('/',async(req,res)=>{
    const dept=await Dept.find();
    return res.json(dept);
})

router.post('/',async(req,res)=>{
    const dept=await new Dept(req.body);
    dept.save();
    return res.json("Added Successfully");
})

router.delete('/:id',async(req,res)=>{
    const dept = await Dept.findByIdAndDelete(req.params.id);
    return res.json("Deleted Successfully");
})

router.put('/:id',async(req,res)=>{
    const dept=await Dept.findByIdAndUpdate(req.params.id,req.body,{new:true});
    return res.json(dept);
})

module.exports=router;