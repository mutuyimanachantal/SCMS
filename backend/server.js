const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const suppliersRouter = require('./routes/suppliers');
const shipmentsRouter = require('./routes/shipments');
const deliveriesRouter = require('./routes/deliveries');
const reportsRouter = require('./routes/reports');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/scms';

app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/suppliers', suppliersRouter);
app.use('/api/shipments', shipmentsRouter);
app.use('/api/deliveries', deliveriesRouter);
app.use('/api/reports', reportsRouter);

app.get('/', (req, res) => {
  res.json({ message: 'SCMS API is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
