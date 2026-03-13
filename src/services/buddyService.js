const buddy = require('../models/Buddy');

exports.getAllBuddies = async () => {
  return await buddy.find().populate('category');
};

exports.getBuddyById = async (id) => {
  return await buddy.findById(id).populate('category');
};

exports.createBuddy = async (buddyData) => {
  const newBuddy = new buddy(buddyData);
  return await newBuddy.save();
};

exports.updateBuddy = async (id, buddyData) => {
  return await buddy.findByIdAndUpdate(id, buddyData, { new: true }).populate('category');
};

exports.deleteBuddy = async (id) => {
  return await buddy.findByIdAndDelete(id);
};