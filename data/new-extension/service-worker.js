/**
 * Facebook Manager Extension - Service Worker
 * Handles Facebook data extraction using proper Facebook API patterns
 */

// Error constants
const ERROR_CODES = {
  INVALID_REQUEST_SOURCE: "ERR_INVALID_REQUEST_SOURCE",
  MISSING_ACTION: "ERR_MISSING_ACTION", 
  UNKNOWN_COMMAND: "ERR_UNKNOWN_COMMAND",
  LOGIN_REQUIRED: "ERR_LOGIN_REQUIRED",
  INIT_DATA_FAILED: "ERR_INIT_DATA_FAILED",
  GENERAL_ERROR: "ERR_GENERAL_ERROR"
};

// Global variables
let extensionId;
let allowedDomains = [];
let isLoggedIn = false;

/**
 * Initialize the extension
 */
const initialize = () => {
  extensionId = chrome.runtime.id;
  allowedDomains = chrome.runtime.getManifest().externally_connectable.matches.map(match => {
    try {
      return new URL(match).hostname;
    } catch {
      return match.replace(/[*\/]/g, '');
    }
  });
  
  // Set up listeners
  chrome.action.onClicked.addListener(() => openFacebookOrApp(true));
  chrome.runtime.onMessage.addListener(handleMessage);
  chrome.runtime.onMessageExternal.addListener(handleExternalMessage);
  
  console.log('Facebook Manager Extension initialized');
};

/**
 * Validate request source
 */
const validateRequest = async (message, sender) => {
  const senderUrl = sender.url || sender.tab?.url;
  if (!senderUrl) {
    throw new Error(ERROR_CODES.INVALID_REQUEST_SOURCE);
  }
  
  const hostname = new URL(senderUrl).hostname;
  if (!allowedDomains.includes(hostname) && !allowedDomains.includes('localhost') && !allowedDomains.includes('127.0.0.1')) {
    throw new Error(ERROR_CODES.INVALID_REQUEST_SOURCE);
  }
  
  if (!message.action) {
    throw new Error(ERROR_CODES.MISSING_ACTION);
  }
};

/**
 * Handle external messages (from websites)
 */
const handleExternalMessage = async (message, sender, sendResponse) => {
  try {
    await validateRequest(message, sender);
    await openFacebookOrApp(false);
    await initializeFacebookData();
    
    switch (message.action) {
      case 'fetchUserInfo':
        return sendResponse(await fetchUserInfo());
      case 'fetchAllFacebookData':
        return sendResponse(await fetchAllFacebookData(message.params?.forceRefresh));
      case 'fetchProfile':
        return sendResponse(await fetchUserInfo());
      case 'fetchFriends':
        return sendResponse(await fetchFriendsData());
      case 'fetchFollowing':
        return sendResponse(await fetchFollowingData());
      case 'checkLogin':
        return sendResponse(await checkLoginStatus());
      case 'unfriendUser':
        if (!message.targetUserId) {
          throw new Error('targetUserId is required for unfriend action');
        }
        const unfriendResult = await unfriendUser(message.targetUserId);
        return sendResponse({ success: true, data: unfriendResult });
      default:
        throw new Error(ERROR_CODES.UNKNOWN_COMMAND);
    }
  } catch (error) {
    console.error('External message error:', error);
    sendResponse({ 
      success: false, 
      error: error.message || ERROR_CODES.GENERAL_ERROR 
    });
  }
  return true;
};

/**
 * Handle internal messages (from content scripts)
 */
const handleMessage = async (message, sender, sendResponse) => {
  try {
    console.log('Service worker received message:', message);
    
    switch (message.action) {
      case 'contentScriptConnected':
        console.log('Content script connected from:', sender.tab?.url);
        return sendResponse({ success: true, message: 'Connection established' });
        
      case 'checkLogin':
        const loginResult = await checkLoginStatus();
        return sendResponse(loginResult);
        
      case 'fetchAllFacebookData':
        const allData = await fetchAllFacebookData(message.params?.forceRefresh);
        return sendResponse(allData);
        
      case 'fetchProfile':
        const profileData = await fetchUserInfo();
        return sendResponse(profileData);
        
      case 'fetchFriends':
        const friendsData = await fetchFriendsData();
        return sendResponse(friendsData);
        
      case 'fetchFollowing':
        const followingData = await fetchFollowingData();
        return sendResponse(followingData);
        
      default:
        return sendResponse({ 
          success: false, 
          error: `Unknown action: ${message.action}` 
        });
    }
  } catch (error) {
    console.error('Message handling error:', error);
    sendResponse({ 
      success: false, 
      error: error.message || ERROR_CODES.GENERAL_ERROR 
    });
  }
  return true;
};

/**
 * Check if user is logged into Facebook using cookies
 */
const getCurrentUserId = () => {
  return new Promise((resolve) => {
    chrome.cookies.get({
      url: 'https://www.facebook.com',
      name: 'c_user'
    }, (cookie) => {
      console.log('Facebook c_user cookie:', cookie);
      resolve(cookie ? cookie.value : null);
    });
  });
};

/**
 * Check login status
 */
const checkLoginStatus = async () => {
  try {
    const userId = await getCurrentUserId();
    isLoggedIn = !!userId;
    
    return {
      success: true,
      isLoggedIn: isLoggedIn,
      userId: userId,
      message: isLoggedIn ? 'Logged in to Facebook' : 'Not logged in to Facebook'
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      isLoggedIn: false
    };
  }
};

/**
 * Fetch user information from Facebook
 */
const fetchUserInfo = async () => {
  try {
    const userId = await getCurrentUserId();
    if (!userId) {
      throw new Error(ERROR_CODES.LOGIN_REQUIRED);
    }

    // Try to fetch from Facebook's policies page to get DTSG and user info
    const response = await fetch('https://www.facebook.com/policies_center/commerce/services', {
      credentials: 'include',
      headers: {
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
      }
    });

    if (!response.ok) {
      throw new Error(ERROR_CODES.INIT_DATA_FAILED);
    }

    const html = await response.text();
    
    // Extract DTSG token
    const dtsgMatch = html.match(/DTSGInitData",\[\],\{"token":"(.*?)"/);
    const userIdMatch = html.match(/"USER_ID":"(.*?)"/);
    const nameMatch = html.match(/"NAME":"(.*?)"/);

    if (dtsgMatch && userIdMatch && nameMatch) {
      const userData = {
        dt: dtsgMatch[1],
        id: userIdMatch[1],
        name: decodeURIComponent(JSON.parse(`"${nameMatch[1]}"`)),
        picture: `https://graph.facebook.com/${userIdMatch[1]}/picture?type=large`,
        email: null // Email is not typically available through this method
      };

      // Store in local storage
      await chrome.storage.local.set({
        fb_profile_data: userData,
        fb_user_id: userData.id,
        fb_dtsg: userData.dt,
        fb_last_profile_sync: Date.now()
      });

      return {
        success: true,
        data: {
          profile: userData
        }
      };
    }

    throw new Error(ERROR_CODES.INIT_DATA_FAILED);
  } catch (error) {
    console.error('Error fetching user info:', error);
    
    // Check if user is not logged in
    const userId = await getCurrentUserId();
    if (!userId) {
      return {
        success: false,
        error: 'Not logged in to Facebook. Please login to Facebook first.',
        loginRequired: true
      };
    }
    
    // If logged in but data fetch failed, try alternative methods
    console.log('Trying alternative data fetch methods...');
    
    // Try to get basic info from cookie and create minimal profile
    const basicProfile = {
      id: userId,
      name: 'Facebook User',
      picture: `https://graph.facebook.com/${userId}/picture?type=large`,
      email: null
    };

    // Store basic profile
    await chrome.storage.local.set({
      fb_profile_data: basicProfile,
      fb_user_id: userId,
      fb_last_profile_sync: Date.now()
    });

    return {
      success: true,
      data: { profile: basicProfile },
      error: 'Limited profile data - Facebook page parsing failed'
    };
  }
};

/**
 * Initialize following collection data
 */
const initializeFollowingCollection = async (userId) => {
  try {
    console.log('Initializing following collection for user:', userId);
    
    const response = await fetch(`https://www.facebook.com/${userId}/following`, {
      credentials: 'include',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch following page: ${response.status}`);
    }
    
    const html = await response.text();
    console.log('Following page loaded, parsing...');
    
    // Look for collection data in script tags
    const scriptRegex = /<script[^>]*>([^<]*(?:"collection"[^<]*)*)<\/script>/gi;
    let match;
    let collectionData = null;
    
    while ((match = scriptRegex.exec(html)) !== null) {
      const scriptContent = match[1];
      if (scriptContent.includes('collection') && scriptContent.includes('count')) {
        try {
          // Try to find JSON objects in the script
          const jsonRegex = /\{[^{}]*"collection"[^{}]*\}/g;
          const jsonMatches = scriptContent.match(jsonRegex);
          
          if (jsonMatches) {
            for (const jsonStr of jsonMatches) {
              try {
                const parsed = JSON.parse(jsonStr);
                if (parsed.collection && parsed.collection.count !== undefined) {
                  collectionData = parsed.collection;
                  break;
                }
              } catch (e) {
                // Continue trying other matches
              }
            }
          }
        } catch (e) {
          console.log('Error parsing script content:', e);
        }
      }
      
      if (collectionData) break;
    }
    
    // If we found collection data, return it
    if (collectionData) {
      console.log('Found following collection data:', collectionData);
      return {
        id: collectionData.id || 'following_collection',
        count: collectionData.count || 0,
        name: collectionData.name || 'Following'
      };
    }
    
    // Fallback: look for count in various places
    const countMatches = [
      html.match(/"following_count":(\d+)/),
      html.match(/following["']\s*:\s*(\d+)/i),
      html.match(/(\d+)\s+following/i)
    ];
    
    for (const countMatch of countMatches) {
      if (countMatch && countMatch[1]) {
        const count = parseInt(countMatch[1]);
        console.log('Found following count via fallback:', count);
        return {
          id: 'following_collection_fallback',
          count: count,
          name: 'Following'
        };
      }
    }
    
    console.log('No following data found, returning empty collection');
    return {
      id: 'following_collection_empty',
      count: 0,
      name: 'Following'
    };
    
  } catch (error) {
    console.error('Error initializing following collection:', error);
    return {
      id: 'following_collection_error',
      count: 0,
      name: 'Following'
    };
  }
};

// Function to get Facebook tokens and parameters needed for GraphQL requests
const getFacebookTokens = async () => {
  try {
    const response = await fetch('https://www.facebook.com/', {
      credentials: 'include',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });
    
    const html = await response.text();
    
    // Extract DTSG token
    const dtsgMatch = html.match(/"DTSGInitData".*?"token":"([^"]+)"/)
                   || html.match(/name="fb_dtsg"\s+value="([^"]+)"/)
                   || html.match(/"f".*?"([^"]{20,})"/);  // Fallback pattern
    
    // Extract LSD token
    const lsdMatch = html.match(/"LSD".*?"token":"([^"]+)"/)
                  || html.match(/name="lsd"\s+value="([^"]+)"/)
                  || html.match(/"lsd":"([^"]+)"/);  // Fallback pattern
    
    // Extract user ID
    const userIdMatch = html.match(/"USER_ID":"(\d+)"/)
                     || html.match(/"userID":"(\d+)"/)
                     || html.match(/c_user=(\d+)/);
    
    if (!dtsgMatch || !userIdMatch) {
      throw new Error('Could not extract required tokens from Facebook');
    }
    
    return {
      dtsg: dtsgMatch[1],
      lsd: lsdMatch ? lsdMatch[1] : '',
      userId: userIdMatch[1]
    };
  } catch (error) {
    console.error('Error getting Facebook tokens:', error);
    throw error;
  }
};

// Function to unfriend a user using Facebook's GraphQL API
const unfriendUser = async (targetUserId) => {
  try {
    console.log('Attempting to unfriend user:', targetUserId);
    
    // Get required tokens
    const tokens = await getFacebookTokens();
    
    // Prepare the GraphQL mutation payload
    const variables = {
      input: {
        source: "profile_button",
        unfriended_user_id: targetUserId,
        actor_id: tokens.userId,
        client_mutation_id: Math.floor(Math.random() * 1000).toString()
      },
      scale: 1
    };
    
    // Prepare form data
    const formData = new URLSearchParams();
    formData.append('av', tokens.userId);
    formData.append('__user', tokens.userId);
    formData.append('__a', '1');
    formData.append('__req', Math.floor(Math.random() * 100).toString());
    formData.append('__hs', Date.now().toString());
    formData.append('dpr', '1');
    formData.append('__rev', '1024709619');
    formData.append('fb_dtsg', tokens.dtsg);
    formData.append('jazoest', '25597');
    if (tokens.lsd) {
      formData.append('lsd', tokens.lsd);
    }
    formData.append('fb_api_caller_class', 'RelayModern');
    formData.append('fb_api_req_friendly_name', 'FriendingCometUnfriendMutation');
    formData.append('variables', JSON.stringify(variables));
    formData.append('server_timestamps', 'true');
    formData.append('doc_id', '23930708339886851');
    
    // Make the unfriend request
    const response = await fetch('https://web.facebook.com/api/graphql/', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'X-FB-Friendly-Name': 'FriendingCometUnfriendMutation',
        'X-Requested-With': 'XMLHttpRequest',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      },
      body: formData.toString()
    });
    
    if (!response.ok) {
      throw new Error(`Unfriend request failed: ${response.status}`);
    }
    
    const result = await response.json();
    console.log('Unfriend response:', result);
    
    // Check if unfriend was successful
    if (result.data && result.data.friend_remove && result.data.friend_remove.unfriended_person) {
      const unfriendedPerson = result.data.friend_remove.unfriended_person;
      if (unfriendedPerson.friendship_status === 'CAN_REQUEST') {
        console.log('Successfully unfriended user:', targetUserId);
        return {
          success: true,
          userId: unfriendedPerson.id,
          status: unfriendedPerson.friendship_status
        };
      }
    }
    
    // If we get here, something went wrong
    throw new Error('Unfriend operation did not complete successfully');
    
  } catch (error) {
    console.error('Error unfriending user:', error);
    throw error;
  }
};

/**
 * Fetch friends data using Facebook's bulk route definitions API
 */
const fetchFriendsData = async () => {
  try {
    console.log('Fetching friends data using bulk route definitions...');
    
    // Get user ID and tokens
    const userId = await getCurrentUserId();
    if (!userId) {
      throw new Error('User not logged in');
    }
    
    const tokens = await getFacebookTokens();
    
    // Prepare the bulk route definitions request
    const formData = new URLSearchParams();
    formData.append('route_urls[0]', `/${userId}/friends`);
    formData.append('route_urls[1]', '/friends');
    formData.append('route_urls[2]', `/${userId}/friends_recent`);
    formData.append('route_urls[3]', `/${userId}/friends_with_upcoming_birthdays`);
    formData.append('routing_namespace', 'fb_comet');
    formData.append('__aaid', '0');
    formData.append('__user', userId);
    formData.append('__a', '1');
    formData.append('__req', Math.floor(Math.random() * 100).toString());
    formData.append('__hs', Date.now().toString());
    formData.append('dpr', '1');
    formData.append('__ccg', 'MODERATE');
    formData.append('__rev', '1024709619');
    formData.append('__s', `${Math.random().toString(36).substr(2, 6)}:${Math.random().toString(36).substr(2, 6)}:${Math.random().toString(36).substr(2, 6)}`);
    formData.append('__hsi', Date.now().toString());
    formData.append('__comet_req', '15');
    formData.append('fb_dtsg', tokens.dtsg);
    formData.append('jazoest', '25235');
    if (tokens.lsd) {
      formData.append('lsd', tokens.lsd);
    }
    formData.append('__spin_r', '1024709619');
    formData.append('__spin_b', 'trunk');
    formData.append('__spin_t', Date.now().toString());
    
    // Make the request
    const response = await fetch('https://web.facebook.com/ajax/bulk-route-definitions/', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'X-Requested-With': 'XMLHttpRequest',
        'X-FB-Friendly-Name': 'BulkRouteDefinitions',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      },
      body: formData.toString()
    });
    
    if (!response.ok) {
      throw new Error(`Friends fetch failed: ${response.status}`);
    }
    
    const responseText = await response.text();
    console.log('Raw bulk route response:', responseText);
    
    // Parse the response (Facebook returns with )]}' prefix)
    let jsonData;
    try {
      const cleanResponse = responseText.replace(/^for \(;;\);\{?/, '').replace(/\}?$/, '');
      jsonData = JSON.parse('{' + cleanResponse + '}');
    } catch (e) {
      console.error('Failed to parse bulk route response:', e);
      throw new Error('Invalid response format');
    }
    
    console.log('Parsed bulk route data:', jsonData);
    
    // Extract friends data from the response
    const friendsData = await parseFriendsFromBulkResponse(jsonData, userId);
    
    // Cache the friends data
    await chrome.storage.local.set({
      fb_friends_data: friendsData,
      fb_last_friends_sync: Date.now()
    });
    
    return {
      success: true,
      data: {
        friends: friendsData
      }
    };
    
  } catch (error) {
    console.error('Error fetching friends data:', error);
    
    // Return cached data if available
    const cachedData = await chrome.storage.local.get('fb_friends_data');
    if (cachedData.fb_friends_data) {
      return {
        success: true,
        data: {
          friends: cachedData.fb_friends_data
        },
        error: `Using cached data: ${error.message}`
      };
    }
    
    return {
      success: false,
      error: error.message,
      data: {
        friends: { count: 0, items: [] }
      }
    };
  }
};

/**
 * Parse friends data from bulk route response
 */
const parseFriendsFromBulkResponse = async (responseData, userId) => {
  try {
    const friends = [];
    
    // Look for friends data in the payload
    if (responseData.payload && responseData.payload.payloads) {
      const payloads = responseData.payload.payloads;
      
      // Check different route endpoints for friends data
      const friendsRoutes = [`/${userId}/friends`, '/friends', `/${userId}/friends_recent`];
      
      for (const route of friendsRoutes) {
        if (payloads[route] && payloads[route].result) {
          const routeData = payloads[route].result;
          
          if (routeData.require) {
            // Parse React component data
            const friendsFromRoute = extractFriendsFromRequireData(routeData.require);
            friends.push(...friendsFromRoute);
          }
        }
      }
    }
    
    // If we got friends, process them
    if (friends.length > 0) {
      // Remove duplicates based on user ID
      const uniqueFriends = friends.filter((friend, index, self) => 
        index === self.findIndex(f => f.id === friend.id)
      );
      
      console.log(`Found ${uniqueFriends.length} unique friends`);
      
      return {
        count: uniqueFriends.length,
        items: uniqueFriends
      };
    }
    
    // If no friends found in bulk response, try alternative method
    return await fetchFriendsAlternative(userId);
    
  } catch (error) {
    console.error('Error parsing friends from bulk response:', error);
    return { count: 0, items: [] };
  }
};

/**
 * Extract friends from Facebook's require data structure
 */
const extractFriendsFromRequireData = (requireData) => {
  const friends = [];
  
  try {
    // Recursively search for friend data in the require structure
    const searchForFriends = (obj) => {
      if (typeof obj !== 'object' || obj === null) return;
      
      // Look for friend-like objects
      if (obj.id && obj.name && typeof obj.id === 'string' && obj.id.match(/^\d+$/)) {
        friends.push({
          id: obj.id,
          name: obj.name,
          profilePicture: obj.profile_picture?.uri || obj.profilePicture || `https://graph.facebook.com/${obj.id}/picture?type=large`,
          username: obj.username || null,
          mutualFriendsCount: obj.mutual_friends?.count || 0,
          isVerified: obj.is_verified || false
        });
      }
      
      // Recursively search nested objects and arrays
      if (Array.isArray(obj)) {
        obj.forEach(searchForFriends);
      } else if (typeof obj === 'object') {
        Object.values(obj).forEach(searchForFriends);
      }
    };
    
    requireData.forEach(searchForFriends);
    
  } catch (error) {
    console.error('Error extracting friends from require data:', error);
  }
  
  return friends;
};

/**
 * Alternative method to fetch friends by parsing friends page directly
 */
const fetchFriendsAlternative = async (userId) => {
  try {
    console.log('Trying alternative friends fetch method...');
    
    const response = await fetch(`https://www.facebook.com/${userId}/friends`, {
      credentials: 'include',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });
    
    if (!response.ok) {
      throw new Error(`Friends page fetch failed: ${response.status}`);
    }
    
    const html = await response.text();
    
    // Look for friends data in script tags
    const friends = [];
    const scriptRegex = /<script[^>]*>([^<]*)<\/script>/gi;
    let match;
    
    while ((match = scriptRegex.exec(html)) !== null) {
      const scriptContent = match[1];
      
      // Look for friend data patterns
      if (scriptContent.includes('"name"') && scriptContent.includes('"id"')) {
        try {
          // Try to extract JSON objects that look like friend data
          const jsonMatches = scriptContent.match(/\{[^{}]*"id"[^{}]*"name"[^{}]*\}/g);
          
          if (jsonMatches) {
            for (const jsonStr of jsonMatches) {
              try {
                const parsed = JSON.parse(jsonStr);
                if (parsed.id && parsed.name && parsed.id.match(/^\d+$/)) {
                  friends.push({
                    id: parsed.id,
                    name: parsed.name,
                    profilePicture: parsed.profile_picture?.uri || `https://graph.facebook.com/${parsed.id}/picture?type=large`,
                    username: parsed.username || null,
                    mutualFriendsCount: 0,
                    isVerified: parsed.is_verified || false
                  });
                }
              } catch (e) {
                // Continue trying other matches
              }
            }
          }
        } catch (e) {
          // Continue searching
        }
      }
    }
    
    // Remove duplicates
    const uniqueFriends = friends.filter((friend, index, self) => 
      index === self.findIndex(f => f.id === friend.id)
    );
    
    console.log(`Alternative method found ${uniqueFriends.length} friends`);
    
    return {
      count: uniqueFriends.length,
      items: uniqueFriends
    };
    
  } catch (error) {
    console.error('Alternative friends fetch failed:', error);
    return { count: 0, items: [] };
  }
};

/**
 * Fetch following data
 */
const fetchFollowingData = async () => {
  try {
    let followingCollection = await chrome.storage.local.get('fb_following_collection');
    
    if (!followingCollection.fb_following_collection) {
      followingCollection.fb_following_collection = await initializeFollowingCollection();
    }

    const following = followingCollection.fb_following_collection || {
      id: 'default_following_collection',
      count: 0,
      name: 'Following',
      items: []
    };

    return {
      success: true,
      data: {
        following: following
      }
    };
  } catch (error) {
    console.error('Error fetching following:', error);
    return {
      success: true,
      data: {
        following: {
          id: 'default_following_collection',
          count: 0,
          name: 'Following',
          items: []
        }
      },
      error: 'Could not fetch following data'
    };
  }
};

/**
 * Fetch all Facebook data
 */
const fetchAllFacebookData = async (forceRefresh = false) => {
  try {
    // First check if user is logged in
    const userId = await getCurrentUserId();
    console.log('User ID from cookie:', userId);
    
    if (!userId) {
      return {
        success: false,
        error: 'Not logged in to Facebook. Please login to Facebook first.',
        loginRequired: true,
        data: null
      };
    }
    const cachedData = await chrome.storage.local.get([
      'fb_profile_data', 'fb_friends_data', 'fb_following_collection',
      'fb_last_sync', 'fb_last_profile_sync', 'fb_last_friends_sync', 'fb_last_following_sync'
    ]);

    const now = Date.now();
    const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

    // Check if we should use cached data
    if (!forceRefresh && cachedData.fb_last_sync && (now - cachedData.fb_last_sync < CACHE_DURATION)) {
      return {
        success: true,
        data: {
          profile: cachedData.fb_profile_data,
          friends: cachedData.fb_friends_data,
          following: cachedData.fb_following_collection,
          lastSync: cachedData.fb_last_sync,
          fromCache: true
        }
      };
    }

    // Fetch fresh data
    console.log('Fetching fresh Facebook data...');
    
    const [profileResult, friendsResult, followingResult] = await Promise.allSettled([
      fetchUserInfo(),
      fetchFriendsData(),
      fetchFollowingData()
    ]);

    const freshData = {
      profile: profileResult.status === 'fulfilled' ? profileResult.value.data?.profile : null,
      friends: friendsResult.status === 'fulfilled' ? friendsResult.value.data?.friends : null,
      following: followingResult.status === 'fulfilled' ? followingResult.value.data?.following : null,
      lastSync: now,
      fromCache: false
    };

    // Store sync timestamp
    await chrome.storage.local.set({ fb_last_sync: now });

    return {
      success: true,
      data: freshData
    };
  } catch (error) {
    console.error('Error fetching all Facebook data:', error);
    
    // Check if it's a login issue
    const userId = await getCurrentUserId();
    if (!userId) {
      return {
        success: false,
        error: 'Not logged in to Facebook. Please login to Facebook first.',
        loginRequired: true,
        data: null
      };
    }
    
    // If logged in but fetch failed, return error instead of dummy data
    return {
      success: false,
      error: `Failed to fetch Facebook data: ${error.message}`,
      loginRequired: false,
      data: null
    };
  }
};

/**
 * Initialize Facebook data (called when extension starts)
 */
const initializeFacebookData = async () => {
  const currentUserId = await getCurrentUserId();
  const storedData = await chrome.storage.local.get(['fb_user_id']);
  
  // If user changed or no stored data, reinitialize
  if (currentUserId !== storedData.fb_user_id) {
    console.log('User changed or no stored data, reinitializing...');
    if (currentUserId) {
      await fetchUserInfo();
      await initializeFollowingCollection();
    }
  } else {
    // Check if following collection exists
    const followingData = await chrome.storage.local.get('fb_following_collection');
    if (!followingData.fb_following_collection) {
      await initializeFollowingCollection();
    }
  }
};

/**
 * Open Facebook or the app
 */
const openFacebookOrApp = async (userClicked = true) => {
  try {
    const userId = await getCurrentUserId();
    
    if (userId) {
      await chrome.storage.local.set({ c_user: userId });
      isLoggedIn = true;
      if (userClicked) {
        chrome.tabs.create({ url: 'http://localhost:3000/facebook' });
      }
    } else if (userClicked) {
      chrome.tabs.create({ url: 'https://www.facebook.com' });
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon128.png',
        title: 'Facebook Login',
        message: 'Please login to Facebook to continue.'
      });
    }
  } catch (error) {
    console.error('Error in openFacebookOrApp:', error);
  }
};

// Initialize the extension
initialize();

console.log('Facebook Manager Service Worker loaded');
