const mongoose = require('mongoose'); 

const courtSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    type: {
        type: String,
        enum:['indoor', 'outdoor'],
        required: true
    },
    price:{
        type: Number,
        default: 200
    },
    status:{
        type: Boolean,

        default: true
    }
}, { timestamps: true });

const Court = mongoose.model('Court', courtSchema);

module.exports = Court;