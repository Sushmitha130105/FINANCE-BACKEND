const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',   
      required: true
    }
  },
  {
    timestamps: true 
  }
);

module.exports = mongoose.model('Transaction', transactionSchema);