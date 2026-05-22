/**
 * Message Handler for Facebook Manager Extension
 * This script handles communication between content scripts, popup, and service worker
 */

// Listen for messages from content scripts and popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Service worker received message:', message);
  
  // Make sure we have a valid message
  if (!message || !message.action) {
    sendResponse({
      success: false,
      error: 'Invalid message format'
    });
    return true;
  }
  
  // Handle various actions
  handleMessageAction(message, sender)
    .then(response => {
      console.log('Sending response:', response);
      sendResponse(response);
    })
    .catch(error => {
      console.error('Error handling message:', error);
      sendResponse({
        success: false,
        error: error.message || 'Unknown error occurred'
      });
    });
  
  // Return true to indicate we'll respond asynchronously
  return true;
});

/**
 * Handle message actions
 * @param {Object} message - The message object
 * @param {Object} sender - Information about message sender
 * @returns {Promise<Object>} - Response to be sent back
 */
async function handleMessageAction(message, sender) {
  const { action, params = {} } = message;
  
  // Check if we're logged into Facebook
  if (action !== 'checkLogin' && action !== 'contentScriptConnected') {
    const isLoggedIn = await checkFacebookLogin();
    if (!isLoggedIn) {
      return {
        success: false,
        error: 'You must be logged into Facebook to use this feature',
        requiresLogin: true
      };
    }
  }
  
  // Route to the appropriate action handler
  switch (action) {
    case 'contentScriptConnected':
      return { success: true, message: 'Connection established' };
      
    case 'checkLogin':
      const isLoggedIn = await checkFacebookLogin();
      return { 
        success: true, 
        isLoggedIn,
        message: isLoggedIn ? 'Logged in to Facebook' : 'Not logged in to Facebook'
      };
      
    case 'fetchProfile':
      return await fetchProfileData();
      
    case 'fetchFriends':
      return await fetchFriendsData();
      
    case 'fetchFollowing':
      return await fetchFollowingData();
      
    case 'fetchMessages':
      return await fetchMessagesData();
      
    case 'fetchPosts':
      return await fetchUserPosts(params.limit || 10);
      
    case 'fetchAllFacebookData':
      return await fetchAllData(params.forceRefresh);
      
    default:
      return {
        success: false,
        error: `Unknown action: ${action}`
      };
  }
}

/**
 * Check if user is logged into Facebook
 * @returns {Promise<boolean>} - True if logged in
 */
async function checkFacebookLogin() {
  try {
    const cookies = await chrome.cookies.getAll({ domain: '.facebook.com' });
    return cookies.some(cookie => cookie.name === 'c_user');
  } catch (error) {
    console.error('Error checking Facebook login:', error);
    return false;
  }
}

/**
 * Fetch all Facebook data
 * @param {boolean} forceRefresh - Whether to force refresh data
 * @returns {Promise<Object>} - All Facebook data
 */
async function fetchAllData(forceRefresh = false) {
  try {
    console.log('Fetching all Facebook data...');
    
    // First check if we have cached data
    const cachedData = await chrome.storage.local.get([
      'fb_profile_data',
      'fb_friends_data',
      'fb_following_data',
      'fb_messages_data',
      'fb_posts',
      'lastDataFetch'
    ]);
    
    // If we have cached data and it's less than 15 minutes old, use it unless forceRefresh is true
    const now = Date.now();
    const lastFetch = cachedData.lastDataFetch || 0;
    const fifteenMinutesInMs = 15 * 60 * 1000;
    
    if (!forceRefresh && lastFetch && (now - lastFetch < fifteenMinutesInMs)) {
      // Return cached data
      return {
        success: true,
        data: {
          profile: cachedData.fb_profile_data,
          friends: cachedData.fb_friends_data,
          following: cachedData.fb_following_data,
          messages: cachedData.fb_messages_data,
          posts: cachedData.fb_posts,
          lastFetch: lastFetch,
          fromCache: true
        }
      };
    }
    
    // Fetch all data
    console.log('Fetching fresh data...');
    
    // For simplicity, we'll use try-catch for each fetch to avoid one failure blocking all
    let profile = null, friends = null, following = null, messages = null, posts = null;
    
    try {
      const profileResult = await fetchProfileData();
      if (profileResult.success) {
        profile = profileResult.data;
      }
    } catch (e) {
      console.error('Error fetching profile:', e);
    }
    
    try {
      const friendsResult = await fetchFriendsData();
      if (friendsResult.success) {
        friends = friendsResult.data;
      }
    } catch (e) {
      console.error('Error fetching friends:', e);
    }
    
    try {
      const followingResult = await fetchFollowingData();
      if (followingResult.success) {
        following = followingResult.data;
      }
    } catch (e) {
      console.error('Error fetching following:', e);
    }
    
    try {
      const messagesResult = await fetchMessagesData();
      if (messagesResult.success) {
        messages = messagesResult.data;
      }
    } catch (e) {
      console.error('Error fetching messages:', e);
    }
    
    try {
      const postsResult = await fetchUserPosts(10);
      if (postsResult.success) {
        posts = postsResult.data;
      }
    } catch (e) {
      console.error('Error fetching posts:', e);
    }
    
    // Save fetch timestamp
    await chrome.storage.local.set({ lastDataFetch: now });
    
    // Return all data
    return {
      success: true,
      data: {
        profile,
        friends,
        following,
        messages,
        posts,
        lastFetch: now,
        fromCache: false
      }
    };
  } catch (error) {
    console.error('Error fetching all data:', error);
    return {
      success: false,
      error: 'Failed to fetch Facebook data: ' + (error.message || 'Unknown error')
    };
  }
}

// Export for service worker
console.log('Message handler loaded');
