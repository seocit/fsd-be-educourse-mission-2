const express = require("express");
const router = express.Router();
const {
	getPretests,
	addPretests,
	updatePretests,
	deletePretests,
} = require("../controller/pretests");

router.get("/", getPretests);
router.post("/", addPretests);
router.put("/:id", updatePretests);
router.delete("/:id", deletePretests);

module.exports = router;
