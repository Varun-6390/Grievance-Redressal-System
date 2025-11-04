const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    status:{
        type:String,
        enum:["N","P","S"],
        default:"N",
        required:true
    }
}, {
    timestamps: true
})

module.exports = mongoose.model('complaint', complaintSchema);