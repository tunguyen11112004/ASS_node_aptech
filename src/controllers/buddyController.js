const buddyService = require('../services/buddyService');
const categoryService = require("../services/categoryService");

exports.getAllBuddies = async (req, res) => {
  try {
    const buddies = await buddyService.getAllBuddies();
    const categories = await categoryService.getAllcategory();
    res.render('admin/buddy/index', { 
        categories,
        buddies, 
        pageTitle: 'Quản lý Buddy',
        message: req.query.message // Lấy thông báo từ query string nếu có
    });

    // res.json(buddies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.showCreateBuddyForm = async (req, res) => {
    const categories = await categoryService.getAllcategory();
    res.render('admin/buddy/form', {
        buddy: null,
        categories,
        pageTitle: 'Tạo Buddy mới',
        formAction: 'buddies',
        method: 'POST'
    });
};


exports.createBuddy = async (req, res) => {
  try {
    const buddy = await buddyService.createBuddy({
        name: req.body.name,
        category: req.body.category,
        age: req.body.age,
        gender: req.body.gender,
        breed: req.body.breed,
        image: req.file ? req.file.filename : null,
        description: req.body.description
    });
    res.redirect('/api/v1/buddies?message=Buddy đã được tạo thành công'); // Chuyển hướng về trang danh sách buddy sau khi tạo thành công
    
    // res.status(201).json(buddy);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getBuddyById = async (req, res) => {
  try {
    const buddy = await buddyService.getBuddyById(req.params.id);
    if (!buddy) {
      return res.status(404).json({ message: 'Buddy not found' });
    }
    res.json(buddy);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.showUpdateBuddyForm = async (req, res) => {
    try {
        const buddy = await buddyService.getBuddyById(req.params.id);
        const categories = await categoryService.getAllcategory();
        res.render('admin/buddy/form', {
            buddy,
            categories,
            pageTitle: 'Cập nhật Buddy',
            formAction: `buddies/${buddy._id}`,
            method: 'PUT'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.updateBuddy = async (req, res) => {
  try {
    const buddy = await buddyService.updateBuddy(req.params.id, {
        name: req.body.name,
        category: req.body.category,
        age: req.body.age,
        gender: req.body.gender,
        breed: req.body.breed,
        image: req.file ? req.file.filename : null,
        description: req.body.description
    });
    if (!buddy) {
      return res.status(404).json({ message: 'Buddy not found' });
    }
    // res.json(buddy);
    res.redirect('/api/v1/buddies?message=Buddy đã được cập nhật thành công');

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteBuddy = async (req, res) => {
  try {
    const buddy = await buddyService.deleteBuddy(req.params.id);
    if (!buddy) {
      return res.status(404).json({ message: 'Buddy not found' });
    }
    res.redirect('/api/v1/buddies?message=Buddy đã được xóa thành công'); // Chuyển hướng về trang danh sách buddy sau khi xóa thành công
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
