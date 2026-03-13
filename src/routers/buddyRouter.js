const express = require('express');
const router = express.Router();
const buddyController = require('../controllers/buddyController');
const upload = require('../middlewares/upload');

router.get('/', buddyController.getAllBuddies);

router.get('/create', buddyController.showCreateBuddyForm);

router.post('/', upload.single('image'), buddyController.createBuddy);

router.post('/', buddyController.createBuddy);

router.get('/:id', buddyController.getBuddyById);

router.get('/:id/edit', buddyController.showUpdateBuddyForm);

router.put('/:id', upload.single('image'), buddyController.updateBuddy);

router.delete('/:id', buddyController.deleteBuddy);

module.exports = router;