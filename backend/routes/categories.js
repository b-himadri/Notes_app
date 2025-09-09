const express = require("express");
const router = express.Router();
let { categories } = require("../data/db");

// Get all categories
router.get("/", (req, res) => {
  res.json(categories);
});

// Create a category
router.post("/", (req, res) => {
  const { name } = req.body;
  const newCategory = {
    id: categories.length + 1,
    name,
  };
  categories.push(newCategory);
  res.status(201).json(newCategory);
});

// Update a category
router.put("/:id", (req, res) => {
  const category = categories.find((c) => c.id === parseInt(req.params.id));
  if (!category) return res.status(404).json({ message: "Category not found" });

  category.name = req.body.name || category.name;
  res.json(category);
});

// Delete a category
router.delete("/:id", (req, res) => {
  const index = categories.findIndex((c) => c.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Category not found" });

  categories.splice(index, 1);
  res.json({ message: "Category deleted successfully" });
});

module.exports = router;
