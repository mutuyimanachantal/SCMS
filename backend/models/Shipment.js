const mongoose = require('mongoose');

const shipmentSchema = new mongoose.Schema({
  shipmentnumber: { type: String, required: true, unique: true },
  shipmentdate: { type: Date, required: true },
  shipmentstatus: {
    type: String,
    required: true,
    enum: ['Pending', 'In Transit', 'Delivered', 'Cancelled']
  },
  destination: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Shipment', shipmentSchema);
