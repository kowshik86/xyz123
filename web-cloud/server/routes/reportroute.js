const exp = require('express');
const Tesseract = require("tesseract.js");
const Pothole = require('../models/Pothole');
const User = require('../models/User');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { checkAndUnlockAchievements, getRewardPointsForSeverity } = require('../utils/rewards');

const router = exp.Router();

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer config for completion images
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'completion-' + uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage, limits: { fileSize: 10 * 1024 * 1024 } });

// Location-based assignment function
const assignMunicipalityUser = async (latitude, longitude) => {
  try {
    // Find municipality users within 10km radius (simplified)
    const municipalityUsers = await User.find({ role: 'municipality', isActive: true });
    
    if (municipalityUsers.length === 0) return null;
    
    // For now, assign to first available user
    // In production, implement proper distance calculation
    return municipalityUsers[0]._id;
  } catch (error) {
    console.error('Error assigning municipality user:', error);
    return null;
  }
};

// Upload route with location-based assignment
router.post('/upload', async (req, res) => {
  try {
    const { submittedBy, location, description, severity, image, latitude, longitude } = req.body;

    if (!image) {
      return res.status(400).json({ error: "Image (base64) is required" });
    }

    // Run OCR directly on base64 string
    const { data: { text } } = await Tesseract.recognize(image, "eng");

    // Regex to find lat/lon
    const latMatch = text.match(/(-?\d{1,2}\.\d{3,})/g);
    const lonMatch = text.match(/(-?\d{2,3}\.\d{3,})/g);

    let potholeLat = latitude || null;
    let potholeLon = longitude || null;

    if (latMatch && lonMatch) {
      potholeLat = parseFloat(latMatch[0]);
      potholeLon = parseFloat(lonMatch[1]);
    }

    // Assign municipality user based on location
    const assignedTo = await assignMunicipalityUser(potholeLat, potholeLon);

    // Calculate reward points based on severity using utility function
    const rewardPoints = getRewardPointsForSeverity(severity);

    // Save to MongoDB
    const newPothole = new Pothole({
      submittedBy,
      image,
      location,
      description,
      severity,
      latitude: potholeLat,
      longitude: potholeLon,
      assignedTo,
      status: 'reported', // Always start as reported
      assignedDate: assignedTo ? new Date() : null,
      municipalityArea: 'Default Area', // Implement proper area detection
      rewardPoints
    });

    await newPothole.save();

    // Update user's reward points and total reports
    if (rewardPoints > 0) {
      await User.findByIdAndUpdate(submittedBy, {
        $inc: {
          rewardPoints: rewardPoints,
          totalReports: 1
        }
      });

      // Check and unlock achievements
      await checkAndUnlockAchievements(submittedBy);
    }    res.json({ 
      message: "Pothole reported successfully", 
      newPothole,
      assigned: !!assignedTo 
    });
  } catch (err) {
    console.error("OCR error:", err);
    res.status(500).json({ error: "Failed to process image" });
  }
});

// Get reported potholes for municipality
router.get("/reported", async (req, res) => {
  try {
    const reported = await Pothole.find({ status: "reported" })
      .populate('submittedBy', 'name email')
      .sort({ createdAt: -1 });
    
    res.json({ success: true, potholes: reported });
  } catch (err) {
    console.error("Error fetching reported potholes:", err);
    res.status(500).json({ success: false, error: "Failed to fetch reported potholes" });
  }
});

// Get assigned potholes for municipality user
router.get("/assigned/:userId", async (req, res) => {
  try {
    const assigned = await Pothole.find({ 
      assignedTo: req.params.userId,
      status: 'under review'
    })
    .populate('submittedBy', 'name email phone')
    .sort({ assignedDate: -1 });

    res.json({ success: true, potholes: assigned });
  } catch (err) {
    console.error("Error fetching assigned potholes:", err);
    res.status(500).json({ success: false, error: "Failed to fetch assigned potholes" });
  }
});

// Assign pothole to municipality user
router.put("/pothole/assign/:id", async (req, res) => {
  try {
    const { assignedTo } = req.body;
    const status = "under review";
    const assignedDate = new Date();

    const updatedPothole = await Pothole.findByIdAndUpdate(
      req.params.id,
      { assignedTo, status, assignedDate },
      { new: true }
    ).populate('submittedBy', 'name email');

    res.json({ success: true, message: "Pothole assigned successfully", pothole: updatedPothole });
  } catch (err) {
    console.error("Error assigning pothole:", err);
    res.status(500).json({ success: false, error: "Failed to assign pothole" });
  }
});

// Mark pothole as complete with image upload
router.put("/pothole/complete/:id", upload.single('completionImage'), async (req, res) => {
  try {
    const { completionNotes } = req.body;
    const status = "completed";
    const dateOfCompletion = new Date();
    const completionImage = req.file ? req.file.filename : null;

    // Get the pothole first to access reward points
    const pothole = await Pothole.findById(req.params.id);
    if (!pothole) {
      return res.status(404).json({ success: false, error: "Pothole not found" });
    }

    const updatedPothole = await Pothole.findByIdAndUpdate(
      req.params.id,
      { 
        status, 
        dateOfCompletion, 
        completionImage,
        completionNotes 
      },
      { new: true }
    ).populate('submittedBy', 'name email');

    // Award reward points to the user when pothole is completed
    if (pothole.rewardPoints > 0) {
      await User.findByIdAndUpdate(pothole.submittedBy, {
        $inc: {
          rewardPoints: pothole.rewardPoints,
          completedReports: 1
        }
      });

      // Check and unlock achievements after completion
      await checkAndUnlockAchievements(pothole.submittedBy);
    }

    res.json({ 
      success: true, 
      message: "Pothole marked as completed",
      pothole: updatedPothole
    });
  } catch (err) {
    console.error("Error completing pothole:", err);
    res.status(500).json({ success: false, error: "Failed to complete pothole" });
  }
});

// Get completed potholes for municipality user
router.get("/completed/:userId", async (req, res) => {
  try {
    const completed = await Pothole.find({
      assignedTo: req.params.userId,
      status: "completed"
    })
    .populate("submittedBy", "name email phone")
    .sort({ dateOfCompletion: -1 });

    res.json({ success: true, potholes: completed });
  } catch (err) {
    console.error("Error fetching completed potholes:", err);
    res.status(500).json({ success: false, error: "Failed to fetch completed potholes" });
  }
});

// Get potholes by user ID (for commuter dashboard)
router.get("/pothole/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    const userId = new mongoose.Types.ObjectId(req.params.id);

    const reported = await Pothole.find({ submittedBy: userId, status: "reported" }).lean();
    const assigned = await Pothole.find({ submittedBy: userId, status: "under review" }).lean();
    const completed = await Pothole.find({ submittedBy: userId, status: "completed" }).lean();

    res.json({
      reported: reported.map(p => ({ ...p, id: p._id, mapUrl: `https://www.google.com/maps?q=${p.latitude},${p.longitude}&z=15&output=embed` })),
      underRepair: assigned.map(p => ({ ...p, id: p._id, mapUrl: `https://www.google.com/maps?q=${p.latitude},${p.longitude}&z=15&output=embed` })),
      finished: completed.map(p => ({ ...p, id: p._id, mapUrl: `https://www.google.com/maps?q=${p.latitude},${p.longitude}&z=15&output=embed` })),
    });

  } catch (err) {
    console.error("Error fetching pothole:", err);
    res.status(500).json({ error: "Failed to fetch pothole" });
  }
});

module.exports = router;
