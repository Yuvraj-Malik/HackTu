const express = require("express");
const router = express.Router();
const { getAdvisory } = require("../controllers/advisoryController");
const multer = require("multer");

const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), getAdvisory);

module.exports = router;
