const mongoose = require('mongoose');

const branchSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["active", "inactive", "delete"],
    }
}, {
    timestamps: true
})

module.exports = mongoose.model('branch', branchSchema);