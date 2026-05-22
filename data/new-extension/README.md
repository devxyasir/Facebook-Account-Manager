# Social Manager - Facebook Tools

## Overview
This Chrome extension enables you to access and manage Facebook data through your own management website. It securely bridges your Facebook account with your management platform, allowing for advanced social media management capabilities.

## Features
- Extracts user profile information (name, ID, profile picture)
- Retrieves friends list and following data
- Fetches user posts and engagement metrics
- Provides a secure API bridge between Facebook and your website
- Maintains authentication using Facebook's cookies

## Installation
1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" in the top right
3. Click "Load unpacked" and select this extension folder
4. The extension icon will appear in your browser toolbar

## Usage
1. Click the extension icon when logged into Facebook
2. You'll be automatically redirected to your management dashboard
3. If not logged in, you'll be prompted to log in to Facebook first
4. Your Facebook data will be accessible through your management website

## API Endpoints
Your website can request the following data types from the extension:

### User Profile
```javascript
chrome.runtime.sendMessage("{extension-id}", 
  { action: "fetchUserProfile" }, 
  response => {
    console.log(response.data); // User profile data
  }
);
```

### Friends List
```javascript
chrome.runtime.sendMessage("{extension-id}", 
  { action: "fetchFriendsList" }, 
  response => {
    console.log(response.data); // Friends data
  }
);
```

### Following Data
```javascript
chrome.runtime.sendMessage("{extension-id}", 
  { action: "fetchFollowing" }, 
  response => {
    console.log(response.data); // Following collection data
  }
);
```

### User Posts
```javascript
chrome.runtime.sendMessage("{extension-id}", 
  { action: "fetchPosts", limit: 20 }, 
  response => {
    console.log(response.data); // Posts data
  }
);
```

### Custom GraphQL Requests
```javascript
chrome.runtime.sendMessage("{extension-id}", 
  { 
    action: "executeGraphQL",
    request: {
      url: "https://www.facebook.com/api/graphql/",
      bodyTemplate: "av=USER_ID&__user=USER_ID&fb_dtsg=FB_DTSG&variables={...}",
      options: { method: "POST" }
    }
  }, 
  response => {
    console.log(response.data); // GraphQL response
  }
);
```

## Website Integration
1. Update the `manifest.json` file's `externally_connectable.matches` to include your website domain
2. Your website must use HTTPS for security
3. Replace "yourdomain.com" with your actual domain in the service worker

## Security Considerations
- This extension only works with your specified domain
- All data extraction happens through the user's authenticated Facebook session
- Sensitive data is stored in Chrome's local storage, not sent to external servers without explicit requests
- The user must be logged into Facebook for any data access to work

## Customization
Edit the `service-worker.js` file to add additional data extraction capabilities or endpoints for your website.

## Warning
This extension is for personal use and management of your own Facebook data. Make sure to comply with Facebook's Terms of Service and Data Policy when using this extension.
