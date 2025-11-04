const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true
    },
    answer: {
        type: String,
       
    },
    userId:{
           type:mongoose.Schema.Types.ObjectId,
           ref:"user",
           required:true
       },
    status: {
        type: String,
        enum: ["active", "inactive", "delete"],
    }
}, {
    timestamps: true
})

module.exports = mongoose.model('Question', questionSchema);