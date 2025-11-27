// server/controllers/enquiryController.js
const Enquiry = require("../models/Enquiry");

exports.createEnquiry = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      eventType,
      eventDate,
      guestCount,
      budgetRange,
      vision,
    } = req.body;

    if (!fullName || !email || !phone || !eventType || !eventDate || !guestCount || !budgetRange || !vision) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newEnquiry = new Enquiry({
      fullName,
      email,
      phone,
      eventType,
      eventDate: new Date(eventDate),
      guestCount,
      budgetRange,
      vision,
    });

    await newEnquiry.save();
    res.status(201).json(newEnquiry);
  } catch (err) {
    console.error("Error saving enquiry:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.getEnquiries = async (req, res) => {
  try {
    const items = await Enquiry.find().sort({ createdAt: -1 }).limit(200);
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
};