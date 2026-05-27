const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
  suppliercode: { type: String, required: true, unique: true },
  suppliername: { type: String, required: true },
  telephone: { type: String, required: true },
  address: { type: String, required: true },
  email: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Supplier', supplierSchema);
