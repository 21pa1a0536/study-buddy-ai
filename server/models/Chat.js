const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  conversation: [
    {
      role: {
        type: String, 
        required: true,
      },
      parts: {
        type: String,
        required: true,
      },
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Chat', chatSchema);