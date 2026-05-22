const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  profileId: {
    type: String,
    required: true,
    unique: true
  },
  profileImage: {
    type: String
  },
  cookies: {
    type: Object
  },
  localStorage: {
    type: Object
  },
  sessionStorage: {
    type: Object
  },
  friendList: [{
    name: String,
    profileLink: String,
    profileImage: String
  }],
  followerList: [{
    name: String,
    profileLink: String,
    profileImage: String
  }],
  messages: [{
    sender: String,
    snippet: String,
    timestamp: Date
  }],
  posts: [{
    content: String,
    likes: Number,
    comments: Number,
    shares: Number,
    timestamp: Date
  }],
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', UserSchema);
