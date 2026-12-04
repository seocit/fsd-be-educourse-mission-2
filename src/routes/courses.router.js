const express = require("express");
const router = express.Router();
const {
	getCourses,
	addCourses,
	updateCourses,
	deleteCourses,
} = require("../controller/courses");

router.get("/", getCourses);
router.post("/", addCourses);
router.put("/:id", updateCourses);
router.delete("/:id", deleteCourses);

module.exports = router;
