// backend/models/Trip.js
const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  from: { type: String, required: true },
  to: { type: String, required: true },
  date: { type: Date, required: true },
  price: { type: Number, required: true },
  totalSeats: { type: Number, required: true },
  reservedSeats: { type: [String], default: [] }, // example seat ids: ['A1','B4']
}, { timestamps: true });

module.exports = mongoose.model('Trip', tripSchema);
