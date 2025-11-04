const mongoose=require('mongoose');

const sessionSchema=new mongoose.Schema({
    name:{
            type:String,
            required:true
        },
        description:{
            type:String,
            required:true
        },
        status:{
            type:String,
            enum:["active","inactive","delete"],
        }
},{
    timestamps:true
})

module.exports=mongoose.model('session',sessionSchema);