const categoryService = require("../services/categoryService");

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await categoryService.getAllcategory();
    // res.json(categories);
    res.render("admin/category/index", {
      categories,
      pageTitle: "Quản lý Category",
      message: req.query.message
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.showCreateCategoryForm = async (req, res) => {
  res.render("admin/category/form", {
    category: null,
    pageTitle: "Tạo Category mới",
    formAction: "/categories",
    method: "POST",
  });
};

exports.createCategory = async (req, res) => {
  try {
    const category = await categoryService.createCategory({
        name: req.body.name,
        description: req.body.description,
    });
    res.redirect('/api/v1/categories?message=Category đã được tạo thành công'); // Chuyển hướng về trang danh sách category sau khi tạo thành công  
    // res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const category = await categoryService.deleteCategory(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.redirect('/api/v1/categories?message=Category đã được xóa thành công'); // Chuyển hướng về trang danh sách category sau khi xóa thành công
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
