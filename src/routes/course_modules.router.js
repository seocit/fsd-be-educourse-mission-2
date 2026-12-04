const express = require("express");
const router = express.Router();
const {
	getCourseModules,
	addCourseModules,
	updateCourseModules,
	deleteCourseModules,
} = require("../controller/course_modules");

router.get("/", getCourseModules);
router.post("/", addCourseModules);
router.put("/:id", updateCourseModules);
router.delete("/:id", deleteCourseModules);

module.exports = router;
