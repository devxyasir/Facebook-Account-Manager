/**
 * Facebook Manager Extension - Content Script
 * This script establishes communication between the React app and the extension
 */

// Helper function to safely get extension ID
function getExtensionId() {
  try {
    return chrome.runtime?.id || 'unknown';
  } catch (error) {
    console.warn('Extension context invalid:', error);
    return 'invalid';
  }
}

// Helper function to safely send messages to background script
function sendMessageSafely(message, responseCallback, errorCallback) {
  try {
    if (!chrome.runtime?.id) {
      throw new Error('Extension context invalidated');
    }
    
    chrome.runtime.sendMessage(message, response => {
      if (chrome.runtime.lastError) {
        console.warn('Runtime message error:', chrome.runtime.lastError);
        if (errorCallback) errorCallback(chrome.runtime.lastError);
        return;
      }
      
      if (responseCallback) responseCallback(response);
    });
  } catch (error) {
    console.warn('Failed to send message:', error);
    if (errorCallback) errorCallback(error);
  }
}

// Indicate when the extension is loaded in a tab
console.log('Facebook Manager Extension content script loaded');

// Listen for messages from the webpage
window.addEventListener('message', (event) => {
  // Only accept messages from the same frame
  if (event.source !== window) return;

  // Check if the message is for our extension
  if (event.data.type === 'FB_CHECK_EXTENSION') {
    // Send a response back to the webpage
    window.postMessage({
      type: 'FB_EXTENSION_CONNECTED',
      extensionId: getExtensionId(),
      timestamp: Date.now()
    }, '*');
    
    // Also notify the extension's background script (with error handling)
    sendMessageSafely({
      action: 'contentScriptConnected',
      url: window.location.href
    });
  }
  
  // Handle data requests from the website
  if (event.data.type === 'FB_REQUEST_DATA') {
    console.log('Content script forwarding request:', event.data);
    
    // Forward the request to the background script with error handling
    sendMessageSafely({
      action: event.data.action,
      params: event.data.params || {}
    }, response => {
      console.log('Content script received response:', response);
      
      // Send the response back to the webpage
      window.postMessage({
        type: 'FB_DATA_RESPONSE',
        requestId: event.data.requestId,
        data: response?.data,
        success: response ? response.success : false,
        error: response?.error,
        loginRequired: response?.loginRequired || false
      }, '*');
    }, () => {
      // Error callback - extension context invalid (only then provide fallback)
      console.log('Extension context invalid, providing fallback data');
      provideFallbackData();
    });
  }
});

// Function to handle the case when Facebook data fails to load
function provideFallbackData() {
  // Create a fallback data structure
  const fallbackData = {
    profile: {
      id: 'sample_id',
      name: 'Demo User',
      profilePicture: 'https://via.placeholder.com/150'
    },
    friends: {
      count: 25,
      items: Array(25).fill().map((_, i) => ({
        id: `friend_${i}`,
        name: `Friend ${i+1}`,
        profilePicture: `https://via.placeholder.com/50?text=F${i+1}`
      }))
    },
    following: {
      count: 10,
      items: Array(10).fill().map((_, i) => ({
        id: `follow_${i}`,
        name: `Following ${i+1}`,
        type: i % 2 === 0 ? 'Person' : 'Page'
      }))
    },
    messages: {
      count: 5,
      unread: 2,
      items: Array(5).fill().map((_, i) => ({
        id: `msg_${i}`,
        sender: `Contact ${i+1}`,
        preview: `This is message preview ${i+1}`,
        timestamp: Date.now() - (i * 86400000),
        isUnread: i < 2
      }))
    }
  };

  // Inject the fallback data into the page
  window.postMessage({
    type: 'FB_FALLBACK_DATA',
    data: fallbackData
  }, '*');
}

// Set up an error handler for the extension (with safety check)
try {
  if (chrome.runtime?.onMessage) {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.action === 'provideErrorFallback') {
        provideFallbackData();
        sendResponse({ success: true });
      }
    });
  }
} catch (error) {
  console.warn('Failed to add runtime message listener:', error);
}

// Notify the page that the extension is loaded
setTimeout(() => {
  window.postMessage({
    type: 'FB_EXTENSION_LOADED',
    timestamp: Date.now()
  }, '*');
}, 1000);
