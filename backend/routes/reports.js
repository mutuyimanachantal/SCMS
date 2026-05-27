const express = require('express');
const router = express.Router();
const Supplier = require('../models/Supplier');
const Shipment = require('../models/Shipment');
const Delivery = require('../models/Delivery');

router.get('/summary', async (req, res) => {
  try {
    const [totalSuppliers, totalShipments, totalDeliveries] = await Promise.all([
      Supplier.countDocuments(),
      Shipment.countDocuments(),
      Delivery.countDocuments()
    ]);

    const shipmentStatuses = await Shipment.aggregate([
      { $group: { _id: '$shipmentstatus', count: { $sum: 1 } } }
    ]);

    const deliveryStatuses = await Delivery.aggregate([
      { $group: { _id: '$deliverystatus', count: { $sum: 1 } } }
    ]);

    const totalQuantityDelivered = await Delivery.aggregate([
      { $group: { _id: null, total: { $sum: '$quantitydelivered' } } }
    ]);

    res.json({
      totalSuppliers,
      totalShipments,
      totalDeliveries,
      totalQuantityDelivered: totalQuantityDelivered[0]?.total || 0,
      shipmentStatuses,
      deliveryStatuses
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/shipments-by-month', async (req, res) => {
  try {
    const data = await Shipment.aggregate([
      { $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$shipmentdate' } },
          count: { $sum: 1 }
      }},
      { $sort: { _id: 1 } }
    ]);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/deliveries-by-month', async (req, res) => {
  try {
    const data = await Delivery.aggregate([
      { $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$deliverydate' } },
          totalQuantity: { $sum: '$quantitydelivered' },
          count: { $sum: 1 }
      }},
      { $sort: { _id: 1 } }
    ]);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/all', async (req, res) => {
  try {
    const [suppliers, shipments, deliveries, summary] = await Promise.all([
      Supplier.find().sort({ createdAt: -1 }).lean(),
      Shipment.find().sort({ createdAt: -1 }).lean(),
      Delivery.find().sort({ createdAt: -1 }).lean(),
      (async () => {
        const [
          totalSuppliers, totalShipments, totalDeliveries,
          shipmentStatuses, deliveryStatuses, totalQuantityDelivered
        ] = await Promise.all([
          Supplier.countDocuments(),
          Shipment.countDocuments(),
          Delivery.countDocuments(),
          Shipment.aggregate([{ $group: { _id: '$shipmentstatus', count: { $sum: 1 } } }]),
          Delivery.aggregate([{ $group: { _id: '$deliverystatus', count: { $sum: 1 } } }]),
          Delivery.aggregate([{ $group: { _id: null, total: { $sum: '$quantitydelivered' } } }])
        ]);
        return { totalSuppliers, totalShipments, totalDeliveries, totalQuantityDelivered: totalQuantityDelivered[0]?.total || 0, shipmentStatuses, deliveryStatuses };
      })()
    ]);
    res.json({ suppliers, shipments, deliveries, summary });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
