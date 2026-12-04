const express = require("express");
const router = express.Router();
const {
	getMyCourses,
	addMyCourses,
	updateMyCourses,
	deleteMyCourses,
} = require("../controller/my_courses");

router.get("/", getMyCourses);
router.post("/", addMyCourses);
router.put("/:id", updateMyCourses);
router.delete("/:id", deleteMyCourses);

module.exports = router;
