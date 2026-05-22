const express = require('express');
const router = express.Router();
const User = require('../models/User');

// @route   POST /api/facebook/save
// @desc    Save or update Facebook user data
// @access  Public
router.post('/save', async (req, res) => {
  try {
    const {
      name,
      profileId,
      profileImage,
      cookies,
      localStorage,
      sessionStorage,
      friendList,
      followerList,
      messages,
      posts
    } = req.body;

    // Check if user already exists
    let user = await User.findOne({ profileId });

    if (user) {
      // Update existing user
      user.name = name || user.name;
      user.profileImage = profileImage || user.profileImage;
      user.cookies = cookies || user.cookies;
      user.localStorage = localStorage || user.localStorage;
      user.sessionStorage = sessionStorage || user.sessionStorage;
      
      if (friendList && friendList.length > 0) {
        user.friendList = friendList;
      }
      
      if (followerList && followerList.length > 0) {
        user.followerList = followerList;
      }
      
      if (messages && messages.length > 0) {
        user.messages = messages;
      }
      
      if (posts && posts.length > 0) {
        user.posts = posts;
      }
      
      user.lastUpdated = Date.now();
      
      await user.save();
      return res.json({ success: true, user });
    }

    // Create new user
    user = new User({
      name,
      profileId,
      profileImage,
      cookies,
      localStorage,
      sessionStorage,
      friendList,
      followerList,
      messages,
      posts
    });

    await user.save();
    res.json({ success: true, user });
  } catch (error) {
    console.error('Error saving Facebook data:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/facebook
// @desc    Get all Facebook users
// @access  Public
router.get('/', async (req, res) => {
  try {
    const users = await User.find().select('-cookies -localStorage -sessionStorage').sort({ lastUpdated: -1 });
    res.json({ success: true, users });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/facebook/:profileId
// @desc    Get Facebook user by profileId
// @access  Public
router.get('/:profileId', async (req, res) => {
  try {
    const user = await User.findOne({ profileId: req.params.profileId });
    
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    res.json({ success: true, user });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   DELETE /api/facebook/:profileId
// @desc    Delete Facebook user
// @access  Public
router.delete('/:profileId', async (req, res) => {
  try {
    const user = await User.findOneAndDelete({ profileId: req.params.profileId });
    
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/facebook/:profileId/friends
// @desc    Get Facebook user's friends
// @access  Public
router.get('/:profileId/friends', async (req, res) => {
  try {
    const user = await User.findOne({ profileId: req.params.profileId });
    
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    res.json({ success: true, friends: user.friendList });
  } catch (error) {
    console.error('Error fetching friends:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/facebook/:profileId/followers
// @desc    Get Facebook user's followers
// @access  Public
router.get('/:profileId/followers', async (req, res) => {
  try {
    const user = await User.findOne({ profileId: req.params.profileId });
    
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    res.json({ success: true, followers: user.followerList });
  } catch (error) {
    console.error('Error fetching followers:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
