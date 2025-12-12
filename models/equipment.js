const mongoose = require('mongoose');

const equipmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        enum: ['racketes', 'shoes']
    },
    totalQuantity: {
        type: Number,
        required: true,
        min:0
    }
}, { timestamps: true });

const Equipment = mongoose.model('Equipment', equipmentSchema);
module.exports = Equipment;
