const mongoose = require('mongoose');

// Client Schema
const clientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide client name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide email'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email']
  },
  company: {
    type: String,
    required: [true, 'Please provide company name'],
    trim: true
  },
  service: {
    type: String,
    required: [true, 'Please provide service'],
    enum: ['Web Development', 'Mobile App Development', 'UI/UX Design', 'Digital Marketing'],
    trim: true
  }
}, {
  timestamps: true
});

// Create text index for search functionality
clientSchema.index({ name: 'text', email: 'text', company: 'text', service: 'text' });

const Client = mongoose.model('Client', clientSchema);

module.exports = Client;
