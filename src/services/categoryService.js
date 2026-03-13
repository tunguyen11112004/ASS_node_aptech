const category = require('../models/Category');

exports.getAllcategory = async () => {
  return await category.find();
};

exports.getCategoryById = async (id) => {
  return await category.findById(id);
};

exports.createCategory = async (categoryData) => {
  const newCategory = new category(categoryData);
  return await newCategory.save();
};

exports.deleteCategory = async (id) => {
  return await category.findByIdAndDelete(id);
};