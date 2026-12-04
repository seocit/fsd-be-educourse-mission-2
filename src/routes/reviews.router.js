const express = require("express");
const router = express.Router();
const {
	getReviews,
	addReviews,
	updateReviews,
	deleteReviews,
} = require("../controller/reviews");

router.get("/", getReviews);
router.post("/", addReviews);
router.put("/:id", updateReviews);
router.delete("/:id", deleteReviews);

module.exports = router;
