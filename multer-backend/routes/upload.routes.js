const express = require("express");
const upload = require("../middleware/multer.middleware");
const uploadImage = require("../controllers/upload.controller");

const router = express.Router();

router.post(
  "/upload",
  upload.array("image", 5),
  uploadImage
);

module.exports = router;
