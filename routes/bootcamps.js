const express = require("express");
const router = express.Router();
const {
  getBootCamps,
  getBootCamp,
  createBootCamp,
  updateBootCamp,
  deleteBootCamp,
  bootCampPhotoUpload,
} = require("../controllers/bootcamps");
const courseRouter = require("./courses");
const advancedResults = require("../middleware/advancedResult");
const Bootcamp = require("../models/Bootcamp");
const { protect, authorize } = require("../middleware/auth");

router.use("/:bootcampId/courses", courseRouter);

router.route("/").get(advancedResults(Bootcamp, 'courses'), getBootCamps).post(protect,authorize('publisher','admin'),createBootCamp);

router
  .route("/:id")
  .get(getBootCamp)
  .put(protect,authorize('publisher','admin'), updateBootCamp)
  .delete(protect,authorize('publisher','admin'),deleteBootCamp);

router.route('/:id/photo').put(protect,authorize('publisher','admin'), bootCampPhotoUpload);
module.exports = router;