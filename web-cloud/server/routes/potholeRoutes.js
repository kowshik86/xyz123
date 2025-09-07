// filepath: c:\Users\Admin\OneDrive\Desktop\vnr-ibt\vnr-ibt-potholemapper\server\routes\potholeRoutes.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.status(401).json({ success: false, message: 'Access token required' });
  
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ success: false, message: 'Invalid token' });
    req.user = user;
    next();
  });
};

// Get potholes for a user (commuter view)
router.get('/pothole/:userId', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Separate potholes by status
    const reported = user.potholes.filter(p => p.status === 'reported');
    const underRepair = user.potholes.filter(p => p.status === 'assigned' || p.status === 'in_progress');
    const finished = user.potholes.filter(p => p.status === 'completed');

    res.json({
      success: true,
      data: {
        reported,
        underRepair,
        finished
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all potholes for municipality
router.get('/municipality/potholes', authenticateToken, async (req, res) => {
  try {
    // Only allow municipality users
    if (req.user.role !== 'municipality') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const users = await User.find({ 'potholes.status': { $ne: 'completed' } })
      .select('name email potholes')
      .populate('potholes.reportedBy', 'name email');

    const allPotholes = [];
    users.forEach(user => {
      user.potholes.forEach(pothole => {
        if (pothole.status !== 'completed') {
          allPotholes.push({
            ...pothole.toObject(),
            reportedBy: user.name,
            userId: user._id
          });
        }
      });
    });

    res.json({ success: true, data: allPotholes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Assign pothole to municipality
router.put('/assign/:userId/:potholeId', authenticateToken, async (req, res) => {
  try {
    // Only allow municipality users
    if (req.user.role !== 'municipality') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const pothole = user.potholes.id(req.params.potholeId);
    if (!pothole) {
      return res.status(404).json({ success: false, message: 'Pothole not found' });
    }

    // Update pothole status
    pothole.status = 'assigned';
    pothole.assignedTo = req.user.userId;
    pothole.assignedDate = new Date();

    await user.save();

    res.json({ success: true, message: 'Pothole assigned successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Mark pothole as in progress
router.put('/progress/:userId/:potholeId', authenticateToken, async (req, res) => {
  try {
    // Only allow municipality users
    if (req.user.role !== 'municipality') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const pothole = user.potholes.id(req.params.potholeId);
    if (!pothole) {
      return res.status(404).json({ success: false, message: 'Pothole not found' });
    }

    // Update pothole status
    pothole.status = 'in_progress';

    await user.save();

    res.json({ success: true, message: 'Pothole status updated to in progress' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Complete pothole
router.put('/complete/:userId/:potholeId', authenticateToken, async (req, res) => {
  try {
    // Only allow municipality users
    if (req.user.role !== 'municipality') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const { completionNotes, completionImage } = req.body;

    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const pothole = user.potholes.id(req.params.potholeId);
    if (!pothole) {
      return res.status(404).json({ success: false, message: 'Pothole not found' });
    }

    // Update pothole status
    pothole.status = 'completed';
    pothole.dateOfCompletion = new Date();
    pothole.completionNotes = completionNotes;
    pothole.completionImage = completionImage;

    // Update user's completed reports count
    user.completedReports += 1;

    // Award bonus points for completion
    const basePoints = pothole.severity === 'high' ? 50 : pothole.severity === 'medium' ? 30 : 20;
    const bonusPoints = Math.floor(basePoints * 0.5); // 50% bonus for completion
    user.rewardPoints += bonusPoints;

    await user.save();

    res.json({ success: true, message: 'Pothole completed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Report new pothole
router.post('/report', authenticateToken, async (req, res) => {
  try {
    const { location, description, severity, image, mapUrl } = req.body;

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Create new pothole
    const newPothole = {
      location,
      description,
      severity,
      image,
      mapUrl,
      status: 'reported',
      reportedBy: req.user.userId,
      rewardPoints: severity === 'high' ? 50 : severity === 'medium' ? 30 : 20
    };

    user.potholes.push(newPothole);
    user.totalReports += 1;
    user.rewardPoints += newPothole.rewardPoints;

    await user.save();

    res.status(201).json({ success: true, message: 'Pothole reported successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;