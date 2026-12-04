const express = require("express");
const router = express.Router();
const {
	getTutors,
	addTutors,
	updateTutors,
	deleteTutors,
} = require("../controller/tutors");

router.get("/", getTutors);
router.post("/", addTutors);
router.put("/:id", updateTutors);
router.delete("/:id", deleteTutors);

module.exports = router;
