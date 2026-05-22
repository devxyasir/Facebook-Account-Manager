import React, { useState } from 'react';
import FacebookManagementTools from './FacebookManagementTools';

const FacebookTools = () => {
  const [activeTab, setActiveTab] = useState('dataSummary');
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

  const handleExport = (format) => {
    // In a real app, this would trigger an API call to export data
    console.log(`Exporting data in ${format} format`);
  };

  const handleSync = () => {
    // In a real app, this would trigger a sync with the extension
    console.log('Syncing data from Facebook');
  };

  const handleClearData = () => {
    // In a real app, this would trigger a confirmation dialog and then API call
    console.log('Clearing stored Facebook data');
  };
  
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
    <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md">
      {/* Tool Tabs */}
      <div className="border-b border-secondary-200 dark:border-secondary-700">
        <nav className="flex -mb-px">
          <button
            onClick={() => setActiveTab('dataSummary')}
            className={`py-4 px-6 font-medium text-sm border-b-2 ${
              activeTab === 'dataSummary'
                ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-300'
            }`}
          >
            Data Summary
          </button>
          <button
            onClick={() => setActiveTab('managementTools')}
            className={`py-4 px-6 font-medium text-sm border-b-2 ${
              activeTab === 'managementTools'
                ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-300'
            }`}
          >
            Management Tools
          </button>
          <button
            onClick={() => setActiveTab('exportTools')}
            className={`py-4 px-6 font-medium text-sm border-b-2 ${
              activeTab === 'exportTools'
                ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-300'
            }`}
          >
            Export Tools
          </button>
          <button
            onClick={() => setActiveTab('dataManagement')}
            className={`py-4 px-6 font-medium text-sm border-b-2 ${
              activeTab === 'dataManagement'
                ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-300'
            }`}
          >
            Data Management
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'managementTools' && <FacebookManagementTools />}
        
        {activeTab === 'dataSummary' && (
          <div>
            <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">Data Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-secondary-50 dark:bg-secondary-700 p-4 rounded-lg">
                <h4 className="text-secondary-500 dark:text-secondary-400 text-sm font-medium mb-1">Profile Data</h4>
                <div className="text-2xl font-semibold text-secondary-900 dark:text-white">1 record</div>
              </div>
              <div className="bg-secondary-50 dark:bg-secondary-700 p-4 rounded-lg">
                <h4 className="text-secondary-500 dark:text-secondary-400 text-sm font-medium mb-1">Friends</h4>
                <div className="text-2xl font-semibold text-secondary-900 dark:text-white">--</div>
              </div>
              <div className="bg-secondary-50 dark:bg-secondary-700 p-4 rounded-lg">
                <h4 className="text-secondary-500 dark:text-secondary-400 text-sm font-medium mb-1">Messages</h4>
                <div className="text-2xl font-semibold text-secondary-900 dark:text-white">--</div>
              </div>
              <div className="bg-secondary-50 dark:bg-secondary-700 p-4 rounded-lg">
                <h4 className="text-secondary-500 dark:text-secondary-400 text-sm font-medium mb-1">Storage Size</h4>
                <div className="text-2xl font-semibold text-secondary-900 dark:text-white">-- KB</div>
              </div>
            </div>

            <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-900 rounded-lg p-4 flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary-500 dark:text-primary-400 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h4 className="font-medium text-primary-800 dark:text-primary-300 mb-1">Data Privacy Information</h4>
                <p className="text-sm text-primary-700 dark:text-primary-400">
                  All your Facebook data is stored securely in your browser and on our server. We never share your data with third parties.
                  You can export or delete your data at any time.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <button 
                onClick={handleSync} 
                className="btn btn-primary flex items-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Sync Data Now
              </button>
            </div>
          </div>
        )}

        {activeTab === 'exportTools' && (
          <div>
            <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">Export Tools</h3>
            
            <div className="space-y-6">
              <div className="bg-white dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg p-4">
                <h4 className="font-medium text-secondary-900 dark:text-white mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-secondary-500 dark:text-secondary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  Export Full Data
                </h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
                  Export all your Facebook data including profile, friends, followers, messages, and settings.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => handleExport('json')} 
                    className="btn btn-secondary btn-sm"
                  >
                    JSON
                  </button>
                  <button 
                    onClick={() => handleExport('csv')} 
                    className="btn btn-secondary btn-sm"
                  >
                    CSV
                  </button>
                  <button 
                    onClick={() => handleExport('pdf')} 
                    className="btn btn-secondary btn-sm"
                  >
                    PDF Report
                  </button>
                </div>
              </div>
              
              <div className="bg-white dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg p-4">
                <h4 className="font-medium text-secondary-900 dark:text-white mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-secondary-500 dark:text-secondary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                  Export Contact Data
                </h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
                  Export your Facebook friends and followers data.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => handleExport('contacts-csv')} 
                    className="btn btn-secondary btn-sm"
                  >
                    CSV
                  </button>
                  <button 
                    onClick={() => handleExport('contacts-vcf')} 
                    className="btn btn-secondary btn-sm"
                  >
                    VCF (vCard)
                  </button>
                </div>
              </div>
              
              <div className="bg-white dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg p-4">
                <h4 className="font-medium text-secondary-900 dark:text-white mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-secondary-500 dark:text-secondary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                  Export Messages
                </h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
                  Export your Facebook Messenger conversations.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => handleExport('messages-json')} 
                    className="btn btn-secondary btn-sm"
                  >
                    JSON
                  </button>
                  <button 
                    onClick={() => handleExport('messages-txt')} 
                    className="btn btn-secondary btn-sm"
                  >
                    TXT
                  </button>
                  <button 
                    onClick={() => handleExport('messages-html')} 
                    className="btn btn-secondary btn-sm"
                  >
                    HTML
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'dataManagement' && (
          <div>
            <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">Data Management</h3>
            
            <div className="space-y-6">
              <div className="bg-white dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg p-4">
                <h4 className="font-medium text-secondary-900 dark:text-white mb-2">Data Refresh</h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
                  Refresh your Facebook data using the Chrome extension.
                </p>
                <button 
                  onClick={handleSync} 
                  className="btn btn-primary"
                >
                  Sync Data Now
                </button>
              </div>
              
              <div className="bg-white dark:bg-secondary-700 border border-secondary-200 dark:border-secondary-600 rounded-lg p-4">
                <h4 className="font-medium text-secondary-900 dark:text-white mb-2">Auto-Sync Settings</h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-4">
                  Configure how often your Facebook data is automatically refreshed.
                </p>
                <div className="flex items-center space-x-3 mb-4">
                  <input type="radio" id="sync-daily" name="sync-frequency" className="h-4 w-4 text-primary-600 border-secondary-300" />
                  <label htmlFor="sync-daily" className="text-sm text-secondary-700 dark:text-secondary-300">Daily</label>
                </div>
                <div className="flex items-center space-x-3 mb-4">
                  <input type="radio" id="sync-weekly" name="sync-frequency" className="h-4 w-4 text-primary-600 border-secondary-300" defaultChecked />
                  <label htmlFor="sync-weekly" className="text-sm text-secondary-700 dark:text-secondary-300">Weekly</label>
                </div>
                <div className="flex items-center space-x-3">
                  <input type="radio" id="sync-manual" name="sync-frequency" className="h-4 w-4 text-primary-600 border-secondary-300" />
                  <label htmlFor="sync-manual" className="text-sm text-secondary-700 dark:text-secondary-300">Manual Only</label>
                </div>
              </div>
              
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900 rounded-lg p-4">
                <h4 className="font-medium text-red-800 dark:text-red-300 mb-2">Danger Zone</h4>
                <p className="text-sm text-red-600 dark:text-red-400 mb-4">
                  Clear all stored Facebook data from our database. This action cannot be undone.
                </p>
                <button 
                  onClick={handleClearData} 
                  className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:focus:ring-offset-secondary-800"
                >
                  Clear All Data
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FacebookTools;
