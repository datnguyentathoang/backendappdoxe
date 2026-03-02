const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const {
  getAll,
  create,
  update,
  findNearest,
} = require("../controllers/parkingController");

router.get("/", getAll);
router.get("/nearest", findNearest);
router.post("/", auth, upload.array("images", 5), create);
router.put("/:id", auth, upload.array("images", 5), update);

module.exports = router;
