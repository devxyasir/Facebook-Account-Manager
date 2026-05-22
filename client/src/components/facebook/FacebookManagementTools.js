import React, { useState } from 'react';

const FacebookManagementTools = () => {
  const [dailyLimits, setDailyLimits] = useState({
    unfriend: 50,
    unfollow: 50,
    cancelRequests: 100,
    unfollowPages: 50,
    deletePosts: 25
  });
  
  const [actionCount, setActionCount] = useState({
    unfriend: 0,
    unfollow: 0,
    cancelRequests: 0,
    unfollowPages: 0,
    deletePosts: 0
  });
  
  const handleRemoveFriends = () => {
    // In a real app, this would identify selected friends and unfriend them
    console.log('Removing selected friends');
    // Update action count
    setActionCount({...actionCount, unfriend: actionCount.unfriend + 1});
  };

  const handleRemoveFollowers = () => {
    // In a real app, this would remove selected followers
    console.log('Removing selected followers');
    setActionCount({...actionCount, unfollow: actionCount.unfollow + 1});
  };

  const handleUnfollowPages = () => {
    // In a real app, this would unfollow selected pages
    console.log('Unfollowing selected pages');
    setActionCount({...actionCount, unfollowPages: actionCount.unfollowPages + 1});
  };

  const handleDeletePosts = () => {
    // In a real app, this would delete selected posts
    console.log('Deleting selected posts');
    setActionCount({...actionCount, deletePosts: actionCount.deletePosts + 1});
  };
  
  const handleCancelRequests = () => {
    // In a real app, this would cancel pending friend requests
    console.log('Canceling pending requests');
    setActionCount({...actionCount, cancelRequests: actionCount.cancelRequests + 1});
  };

  return (
    <div>
      <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">Facebook Management Tools</h3>
      
      {/* Daily Limits Information */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900 rounded-lg p-4 mb-6">
        <h4 className="font-medium text-blue-800 dark:text-blue-300 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Daily Action Limits
        </h4>
        <div className="mt-2 grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
          <div className="flex justify-between">
            <span className="text-secondary-600 dark:text-secondary-400">Unfriend:</span>
            <span className="font-medium text-blue-700 dark:text-blue-400">{actionCount.unfriend}/{dailyLimits.unfriend}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary-600 dark:text-secondary-400">Unfollow:</span>
            <span className="font-medium text-blue-700 dark:text-blue-400">{actionCount.unfollow}/{dailyLimits.unfollow}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary-600 dark:text-secondary-400">Cancel Requests:</span>
            <span className="font-medium text-blue-700 dark:text-blue-400">{actionCount.cancelRequests}/{dailyLimits.cancelRequests}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary-600 dark:text-secondary-400">Unlike Pages:</span>
            <span className="font-medium text-blue-700 dark:text-blue-400">{actionCount.unfollowPages}/{dailyLimits.unfollowPages}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary-600 dark:text-secondary-400">Delete Posts:</span>
            <span className="font-medium text-blue-700 dark:text-blue-400">{actionCount.deletePosts}/{dailyLimits.deletePosts}</span>
          </div>
        </div>
        <p className="mt-2 text-xs text-blue-700 dark:text-blue-400">
          Note: Facebook has rate limits for these actions. Exceeding these limits may result in temporary restrictions on your account.
        </p>
      </div>
      
      <div className="space-y-6">
        {/* Friend List Cleaner */}
        <div className="bg-white dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg p-4">
          <h4 className="font-medium text-secondary-900 dark:text-white mb-2 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Friend List Cleaner
          </h4>
          <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
            Say goodbye to dead connections and keep your circle clean.
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            <div className="flex items-center p-2 bg-secondary-50 dark:bg-secondary-600 rounded">
              <input type="checkbox" className="mr-2" id="inactive-friends" />
              <label htmlFor="inactive-friends" className="text-sm">Inactive Friends</label>
            </div>
            <div className="flex items-center p-2 bg-secondary-50 dark:bg-secondary-600 rounded">
              <input type="checkbox" className="mr-2" id="unfollowed-friends" />
              <label htmlFor="unfollowed-friends" className="text-sm">Unfollowed Friends</label>
            </div>
          </div>
          <button 
            onClick={handleRemoveFriends}
            disabled={actionCount.unfriend >= dailyLimits.unfriend}
            className={`${actionCount.unfriend >= dailyLimits.unfriend ? 'bg-gray-400 cursor-not-allowed' : 'btn btn-primary'} py-2 px-4 rounded-md text-white`}
          >
            {actionCount.unfriend >= dailyLimits.unfriend ? 'Daily Limit Reached' : 'Clean Friends'}
          </button>
          {actionCount.unfriend >= dailyLimits.unfriend && (
            <p className="mt-2 text-xs text-red-600 dark:text-red-400">
              You've reached your daily limit of {dailyLimits.unfriend} unfriends. Try again tomorrow.
            </p>
          )}
        </div>
        
        {/* Sent Requests Cleaner */}
        <div className="bg-white dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg p-4">
          <h4 className="font-medium text-secondary-900 dark:text-white mb-2 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Sent Requests Cleaner
          </h4>
          <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
            Cancel old friend requests you've sent and clean up your pending connections.
          </p>
          <div className="flex items-center mb-4">
            <input type="checkbox" className="mr-2" id="older-than" />
            <label htmlFor="older-than" className="text-sm mr-2">Older than</label>
            <select className="text-sm p-1 border rounded">
              <option>7 days</option>
              <option>30 days</option>
              <option>90 days</option>
              <option>1 year</option>
            </select>
          </div>
          <button 
            onClick={handleCancelRequests}
            disabled={actionCount.cancelRequests >= dailyLimits.cancelRequests}
            className={`${actionCount.cancelRequests >= dailyLimits.cancelRequests ? 'bg-gray-400 cursor-not-allowed' : 'btn btn-primary'} py-2 px-4 rounded-md text-white`}
          >
            {actionCount.cancelRequests >= dailyLimits.cancelRequests ? 'Daily Limit Reached' : 'Cancel Pending Requests'}
          </button>
          {actionCount.cancelRequests >= dailyLimits.cancelRequests && (
            <p className="mt-2 text-xs text-red-600 dark:text-red-400">
              You've reached your daily limit of {dailyLimits.cancelRequests} cancelations. Try again tomorrow.
            </p>
          )}
        </div>
        
        {/* Unfollow Manager */}
        <div className="bg-white dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg p-4">
          <h4 className="font-medium text-secondary-900 dark:text-white mb-2 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM21 12h-6" />
            </svg>
            Unfollow Manager
          </h4>
          <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
            Easily unfollow people and pages to clean up your feed.
          </p>
          <div className="mb-4">
            <div className="flex items-center mb-2">
              <input type="checkbox" className="mr-2" id="select-all-followers" />
              <label htmlFor="select-all-followers" className="text-sm font-medium">Select All Followers</label>
            </div>
            <button 
              onClick={handleRemoveFollowers}
              disabled={actionCount.unfollow >= dailyLimits.unfollow} 
              className={`${actionCount.unfollow >= dailyLimits.unfollow ? 'bg-gray-400 cursor-not-allowed' : 'btn btn-primary'} py-2 px-4 rounded-md text-white mr-2`}
            >
              {actionCount.unfollow >= dailyLimits.unfollow ? 'Daily Limit Reached' : 'Remove Selected Followers'}
            </button>
          </div>
          {actionCount.unfollow >= dailyLimits.unfollow && (
            <p className="mt-2 text-xs text-red-600 dark:text-red-400">
              You've reached your daily limit of {dailyLimits.unfollow} unfollows. Try again tomorrow.
            </p>
          )}
        </div>
        
        {/* Liked Pages Manager */}
        <div className="bg-white dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg p-4">
          <h4 className="font-medium text-secondary-900 dark:text-white mb-2 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
            </svg>
            Liked Pages Manager
          </h4>
          <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
            Unlike pages you no longer care about and refresh your interests.
          </p>
          <div className="mb-4">
            <div className="flex items-center mb-2">
              <input type="checkbox" className="mr-2" id="select-all-pages" />
              <label htmlFor="select-all-pages" className="text-sm font-medium">Select All Pages</label>
            </div>
            <div className="flex items-center mb-2">
              <input type="checkbox" className="mr-2" id="inactive-pages" />
              <label htmlFor="inactive-pages" className="text-sm">Inactive Pages (no posts in 3 months)</label>
            </div>
            <button 
              onClick={handleUnfollowPages}
              disabled={actionCount.unfollowPages >= dailyLimits.unfollowPages}
              className={`${actionCount.unfollowPages >= dailyLimits.unfollowPages ? 'bg-gray-400 cursor-not-allowed' : 'btn btn-primary'} py-2 px-4 rounded-md text-white`}
            >
              {actionCount.unfollowPages >= dailyLimits.unfollowPages ? 'Daily Limit Reached' : 'Unlike Selected Pages'}
            </button>
          </div>
          {actionCount.unfollowPages >= dailyLimits.unfollowPages && (
            <p className="mt-2 text-xs text-red-600 dark:text-red-400">
              You've reached your daily limit of {dailyLimits.unfollowPages} page unlikes. Try again tomorrow.
            </p>
          )}
        </div>
        
        {/* Post Management */}
        <div className="bg-white dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg p-4">
          <h4 className="font-medium text-secondary-900 dark:text-white mb-2 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Post Management
          </h4>
          <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
            Delete old posts and maintain your digital presence.
          </p>
          <div className="flex flex-wrap gap-3 mb-4">
            <div className="flex items-center p-2 bg-secondary-50 dark:bg-secondary-600 rounded">
              <input type="radio" name="post-type" id="all-posts" className="mr-2" />
              <label htmlFor="all-posts" className="text-sm">All Posts</label>
            </div>
            <div className="flex items-center p-2 bg-secondary-50 dark:bg-secondary-600 rounded">
              <input type="radio" name="post-type" id="my-posts" className="mr-2" />
              <label htmlFor="my-posts" className="text-sm">My Posts</label>
            </div>
            <div className="flex items-center p-2 bg-secondary-50 dark:bg-secondary-600 rounded">
              <input type="radio" name="post-type" id="tagged-posts" className="mr-2" />
              <label htmlFor="tagged-posts" className="text-sm">Tagged Posts</label>
            </div>
          </div>
          <div className="flex items-center mb-4">
            <label className="text-sm mr-2">Date Range:</label>
            <select className="text-sm p-1 border rounded mr-2">
              <option>All Time</option>
              <option>Past Year</option>
              <option>Past Month</option>
              <option>Past Week</option>
            </select>
          </div>
          <button 
            onClick={handleDeletePosts}
            disabled={actionCount.deletePosts >= dailyLimits.deletePosts}
            className={`${actionCount.deletePosts >= dailyLimits.deletePosts ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'} text-white py-2 px-4 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:focus:ring-offset-secondary-800`}
          >
            {actionCount.deletePosts >= dailyLimits.deletePosts ? 'Daily Limit Reached' : 'Delete Posts'}
          </button>
          {actionCount.deletePosts >= dailyLimits.deletePosts && (
            <p className="mt-2 text-xs text-red-600 dark:text-red-400">
              You've reached your daily limit of {dailyLimits.deletePosts} post deletions. Try again tomorrow.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacebookManagementTools;
