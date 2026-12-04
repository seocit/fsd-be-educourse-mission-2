const express = require("express");
const router = express.Router();
const {
	getOrders,
	addOrders,
	updateOrders,
	deleteOrders,
} = require("../controller/orders");

router.get("/", getOrders);
router.post("/", addOrders);
router.put("/:id", updateOrders);
router.delete("/:id", deleteOrders);

module.exports = router;
