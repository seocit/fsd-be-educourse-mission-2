const express = require("express");
const router = express.Router();
const {
	getPayments,
	addPayments,
	updatePayments,
	deletePayments,
} = require("../controller/payments");

router.get("/", getPayments);
router.post("/", addPayments);
router.put("/:id", updatePayments);
router.delete("/:id", deletePayments);

module.exports = router;
