const express = require("express");

const categoriesRouter = require("./course_categories.router")

const router = express.Router();

router.use('/course', categoriesRouter);

module.exports = router