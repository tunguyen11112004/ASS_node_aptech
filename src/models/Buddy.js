const mongoose = require('mongoose');

const buddySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  },
  age: {
    type: Number
  },
  gender: {
    type: String,
    enum: ['Đực', 'cái']
  },
  breed: {
    type: String
  },
  image: {
    type: String
  },
  description: {
    type: String
  }

},{ timestamps: true });

module.exports = mongoose.model('Buddy', buddySchema);