const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
    question: {
        type: mongoose.Schema.Types.ObjectId,
        ref:'Question',
        required: true
    },
    answer: {
        type: String,
        required: true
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

module.exports = mongoose.model('Answer', answerSchema);