const express = require("express");
const router = express.Router();
const {
	getMaterials,
	addMaterials,
	updateMaterials,
	deleteMaterials,
} = require("../controller/materials");

router.get("/", getMaterials);
router.post("/", addMaterials);
router.put("/:id", updateMaterials);
router.delete("/:id", deleteMaterials);

module.exports = router;
