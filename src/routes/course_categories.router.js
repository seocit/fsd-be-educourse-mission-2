const express = require("express");
const router = express.Router();
const { getCategories, addCategories, updateCategories, deleteCategories } = require("../controller/course_categories")

router.get("/categories", getCategories);
router.post("/categories", addCategories);
router.put("/categories/:idCategory", updateCategories);
router.delete("/categories/:idCategory", deleteCategories);

module.exports = router
