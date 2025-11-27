// server/routes/enquiryRoutes.js
const express = require("express");
const router = express.Router();

const {
  createEnquiry,
  getEnquiries,
} = require("../controllers/enquiryController");

router.post("/enquiry", createEnquiry);
router.get("/enquiry", getEnquiries);

module.exports = router;
