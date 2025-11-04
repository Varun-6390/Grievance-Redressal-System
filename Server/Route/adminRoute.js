const Admin=require('../models/Admin');
const express =require('express');
const router=express.Router();

router.post('/',async(req,res)=>{
    const admin=await new Admin(req.body);
     admin.save();
    return res.json(req.body);
})

router.post('/login', async(req,res)=>{  
    const {email,password}=req.body;
    const result=await Admin.findOne({email:email});
    if(!result)
    {
        return res.json({message:"Details not found"});
    }
    if(password==result.password)
    {
        return res.json({message:"Login Successfully",admin:{
            role:'admin',
            id:result._id,
            email:result.email,
            name:result.name
        }})
    }
    else{
        return res.json({message:"Wrong Password!! Try again!!!"});
    }
})

router.put('/change/:id', async(req,res)=>{
    const {op,np,cnp}  = req.body;
    const admin = await Admin.findById(req.params.id);
    if(!admin){
        return res.json("Admin Not Found");
    }
    if(!(admin.password==op)){
        return res.json("old password not matched")
    }
    if(op==np){
        return res.json("Old and new Password are same")
    }else{
        if(np==cnp){
            try{
                const u = await Admin.findByIdAndUpdate(req.params.id,{password:cnp})
            return res.json("Password changed successfuly")
            }catch(er){
                console.log(er)
            }
        }else{
            return res.json(" new password and confirm new password not matched")
        }
    }
})

module.exports=router