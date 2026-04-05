const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const auth = require('../middleware/auth');


router.post('/', auth, async (req, res) => {
  try {
    const { amount, description } = req.body;

   
    if (!amount || !description) {
      return res.status(400).json({ error: 'Amount and description are required' });
    }

    const transaction = new Transaction({
      amount,
      description,
      userId: req.user.id   // link transaction to logged-in user
    });

    await transaction.save();
    res.status(201).json({
      message: 'Transaction created successfully',
      transaction
    });
  } catch (err) {
    console.error('Error creating transaction:', err.message);
    res.status(500).json({ error: 'Server error while creating transaction' });
  }
});


router.get('/', auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.id });
    res.json(transactions);
  } catch (err) {
    console.error('Error fetching transactions:', err.message);
    res.status(500).json({ error: 'Server error while fetching transactions' });
  }
});


router.get('/:id', auth, async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json(transaction);
  } catch (err) {
    console.error('Error fetching transaction:', err.message);
    res.status(500).json({ error: 'Server error while fetching transaction' });
  }
});


router.put('/:id', auth, async (req, res) => {
  try {
    const { amount, description } = req.body;

    
    if (!amount || !description) {
      return res.status(400).json({ error: 'Amount and description are required' });
    }

    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { amount, description },
      { new: true } 
    );

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({ message: 'Transaction updated successfully', transaction });
  } catch (err) {
    console.error('Error updating transaction:', err.message);
    res.status(500).json({ error: 'Server error while updating transaction' });
  }
});


router.delete('/:id', auth, async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({ message: 'Transaction deleted successfully' });
  } catch (err) {
    console.error('Error deleting transaction:', err.message);
    res.status(500).json({ error: 'Server error while deleting transaction' });
  }
});

module.exports = router;