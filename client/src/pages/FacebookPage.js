/* global chrome */
import React, { useState, useEffect } from 'react';
import FacebookProfile from '../components/facebook/FacebookProfile';
import FacebookFriends from '../components/facebook/FacebookFriends';
import FacebookFollowers from '../components/facebook/FacebookFollowers';
import FacebookMessages from '../components/facebook/FacebookMessages';
import FacebookFriendsManager from '../components/facebook/FacebookFriendsManager';
import FacebookTools from '../components/facebook/FacebookTools';

const FacebookPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isLoading, setIsLoading] = useState(true);
  const [facebookData, setFacebookData] = useState(null);
  const [error, setError] = useState(null);
  const [extensionConnected, setExtensionConnected] = useState(false);
  const [extensionCheckCount, setExtensionCheckCount] = useState(0);

  // Transform extension data to match component expectations
  const transformExtensionData = (extensionData) => {
    console.log('Transforming extension data:', extensionData);
    
    return {
      // Transform profile data
      profile: extensionData.profile ? {
        name: extensionData.profile.name || extensionData.profile.userName || 'Facebook User',
        profilePicture: extensionData.profile.picture || extensionData.profile.profilePicture,
        email: extensionData.profile.email,
        username: extensionData.profile.username,
        location: extensionData.profile.location,
        id: extensionData.profile.id || extensionData.profile.userId,
        friendsCount: extensionData.friends?.count || 0,
        followersCount: extensionData.following?.count || 0,
        postsCount: extensionData.posts?.count || 0,
        likesCount: extensionData.profile.likesCount || 0,
        lastUpdated: extensionData.profile.lastUpdated || extensionData.lastSync || Date.now()
      } : null,
      
      // Transform friends data
      friends: extensionData.friends ? {
        count: extensionData.friends.count || 0,
        items: extensionData.friends.items || []
      } : null,
      
      // Transform followers/following data
      followers: extensionData.following ? {
        count: extensionData.following.count || 0,
        items: extensionData.following.items || [],
        name: extensionData.following.name || 'Following'
      } : null,
      
      // Transform messages data
      messages: extensionData.messages ? {
        count: extensionData.messages.count || 0,
        unread: extensionData.messages.unread || 0,
        conversations: extensionData.messages.conversations || []
      } : null,
      
      // Add metadata
      lastSync: extensionData.lastSync || Date.now(),
      fromCache: extensionData.fromCache || false,
      error: extensionData.error
    };
  };

  // Direct communication with extension service worker
  useEffect(() => {
    const checkExtensionAndFetchData = async () => {
      try {
        // Try to get extension ID (this will be available if extension is installed)
        if (typeof chrome !== 'undefined' && chrome.runtime) {
          console.log('Attempting direct service worker communication...');
          
          // Use known extension ID (chrome.runtime.id only works from within extension)
          const extensionId = 'ohpdopceccdcikodknhpjkkaaekbnchh'; // Facebook Manager Extension ID
          
          // Try to send message directly to extension
          chrome.runtime.sendMessage(
            extensionId,
            { action: 'fetchAllFacebookData', params: { forceRefresh: false } },
            (response) => {
              if (chrome.runtime.lastError) {
                console.error('Extension communication error:', chrome.runtime.lastError.message);
                setError('Extension not found. Please install Facebook Manager Extension.');
                return;
              }
              
              console.log('Direct response from service worker:', response);
              
              if (response.loginRequired) {
                setError('Please login to Facebook first. Open Facebook in another tab and login, then refresh this page.');
              } else if (response.success && response.data) {
                const transformedData = transformExtensionData(response.data);
                setFacebookData(transformedData);
                setExtensionConnected(true);
                setError(null);
              } else if (response.error) {
                setError(`Extension error: ${response.error}`);
              }
              
              setIsLoading(false);
            }
          );
        } else {
          setError('Chrome extension API not available. Please use a Chrome-based browser.');
        }
      } catch (error) {
        console.error('Extension check error:', error);
        setError('Failed to communicate with extension.');
        setIsLoading(false);
      }
    };

    checkExtensionAndFetchData();
  }, []);

  // Function to unfriend a user
  const handleUnfriend = async (friendId, friend) => {
    try {
      console.log('Attempting to unfriend:', friend?.name || friendId);
      
      const extensionId = 'ohpdopceccdcikodknhpjkkaaekbnchh'; // Facebook Manager Extension ID
      
      // Send unfriend request to extension
      return new Promise((resolve, reject) => {
        chrome.runtime.sendMessage(
          extensionId,
          { action: 'unfriendUser', targetUserId: friendId },
          (response) => {
            if (chrome.runtime.lastError) {
              console.error('Extension communication error:', chrome.runtime.lastError.message);
              reject(new Error('Failed to communicate with extension'));
              return;
            }
            
            console.log('Unfriend response:', response);
            
            if (response.success) {
              console.log('Successfully unfriended user:', response.data);
              resolve({ success: true, data: response.data });
            } else {
              reject(new Error(response.error || 'Failed to unfriend user'));
            }
          }
        );
      });
    } catch (error) {
      console.error('Error unfriending user:', error);
      throw error;
    }
  };

  // Tab content mapping
  const tabContent = {
    profile: <FacebookProfile profile={facebookData?.profile} />,
    friends: <FacebookFriends friends={facebookData?.friends?.items || []} />,
    'friends-manager': <FacebookFriendsManager 
      friends={facebookData?.friends?.items || []} 
      onUnfriend={handleUnfriend}
    />,
    followers: <FacebookFollowers 
      followers={facebookData?.followers?.items || facebookData?.following?.items || []} 
      title={facebookData?.followers?.name || facebookData?.following?.name || 'Following'}
    />,
    messages: <FacebookMessages messages={facebookData?.messages || { count: 0, conversations: [] }} />,
    tools: <FacebookTools />
  };

  // Handle manual sync with extension
  const handleSync = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      if (extensionConnected) {
        console.log('Requesting data from extension...');
        // Request data from the extension
        window.postMessage({
          type: 'FB_REQUEST_DATA',
          action: 'fetchAllFacebookData',
          requestId: Date.now(),
          params: { forceRefresh: true }
        }, '*');
        
        // Set a timeout in case the extension doesn't respond
        setTimeout(() => {
          if (isLoading) {
            setIsLoading(false);
            setError('Extension did not respond in time. Please try again.');
          }
        }, 10000);
      } else {
        // No extension detected
        setTimeout(() => {
          setIsLoading(false);
          setError('Extension not detected. Please install the Facebook Manager extension to continue.');
        }, 1500);
      }
    } catch (err) {
      console.error('Error syncing Facebook data:', err);
      setError('Failed to sync Facebook data: ' + (err.message || 'Unknown error'));
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">Facebook Manager</h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            View and manage your Facebook data, friends, and messages.
          </p>
        </div>
        <div className="flex items-center">
          {/* Extension Connection Status */}
          <div className="mr-4">
            {extensionConnected ? (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                <svg className="mr-1 h-2 w-2 text-green-500" fill="currentColor" viewBox="0 0 8 8">
                  <circle cx="4" cy="4" r="3" />
                </svg>
                Extension Connected
              </span>
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">
                <svg className="mr-1 h-2 w-2 text-red-500" fill="currentColor" viewBox="0 0 8 8">
                  <circle cx="4" cy="4" r="3" />
                </svg>
                Extension Not Detected
              </span>
            )}
          </div>
          <button 
            onClick={handleSync}
            disabled={isLoading}
            className="btn btn-primary flex items-center"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Syncing...
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Sync Data
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900 text-red-700 dark:text-red-300 p-4 rounded-lg mb-6">
          <div className="flex">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Connection Required Message */}
      {!isLoading && !facebookData && !error && (
        <div className="bg-primary-50 dark:bg-primary-900/30 border border-primary-100 dark:border-primary-800 rounded-lg p-6 mb-6">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-medium text-primary-800 dark:text-primary-300">Facebook Connection Required</h3>
              <div className="mt-2 text-primary-700 dark:text-primary-400">
                <p>To use the Facebook Manager, please follow these steps:</p>
                <ol className="list-decimal list-inside mt-2 space-y-1 ml-4">
                  <li>Install our Chrome extension {extensionConnected ? '✓' : ''}</li>
                  <li>Log in to Facebook in your browser</li>
                  <li>Click on the extension icon to authorize data access</li>
                  <li>Return to this page and click "Sync Data"</li>
                </ol>
              </div>
              {!extensionConnected && (
                <div className="mt-4">
                  <button className="btn btn-primary">
                    Get Chrome Extension
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="mb-6 border-b border-secondary-200 dark:border-secondary-700">
        <nav className="flex -mb-px">
          {['profile', 'friends', 'friends-manager', 'followers', 'messages', 'tools'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-6 font-medium text-sm border-b-2 ${
                activeTab === tab
                  ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-300'
              }`}
            >
              {tab === 'friends-manager' ? 'Unfriend Manager' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="min-h-[60vh]">
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
          </div>
        ) : (
          tabContent[activeTab]
        )}
      </div>
    </div>
  );
};

export default FacebookPage;
