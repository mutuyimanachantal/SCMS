const mongoose = require('mongoose');

const deliverySchema = new mongoose.Schema({
  deliverycode: { type: String, required: true, unique: true },
  deliverydate: { type: Date, required: true },
  quantitydelivered: { type: Number, required: true },
  deliverystatus: {
    type: String,
    required: true,
    enum: ['Pending', 'Completed', 'Failed', 'Partial']
  }
}, { timestamps: true });

module.exports = mongoose.model('Delivery', deliverySchema);
