const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

router.get('/', categoryController.getAllCategories);

router.get('/create', categoryController.showCreateCategoryForm);

router.post('/', categoryController.createCategory);

router.delete('/:id', categoryController.deleteCategory);

module.exports = router;