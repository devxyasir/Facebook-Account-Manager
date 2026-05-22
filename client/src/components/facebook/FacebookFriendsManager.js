import React, { useState, useEffect } from 'react';

const FacebookFriendsManager = ({ friends = [], onUnfriend }) => {
  const [selectedFriends, setSelectedFriends] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [filterBy, setFilterBy] = useState('all');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedCount, setProcessedCount] = useState(0);
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Safety limits
  const MAX_BATCH_SIZE = 10;
  const DELAY_BETWEEN_ACTIONS = 2000; // 2 seconds

  // Filter and sort friends
  const filteredFriends = friends
    .filter(friend => {
      const matchesSearch = friend.name.toLowerCase().includes(searchTerm.toLowerCase());
      if (filterBy === 'all') return matchesSearch;
      if (filterBy === 'mutual') return matchesSearch && (friend.mutualFriendsCount || 0) > 0;
      if (filterBy === 'no_mutual') return matchesSearch && (friend.mutualFriendsCount || 0) === 0;
      return matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'mutual') return (b.mutualFriendsCount || 0) - (a.mutualFriendsCount || 0);
      return 0;
    });

  const handleSelectFriend = (friendId) => {
    const newSelected = new Set(selectedFriends);
    if (newSelected.has(friendId)) {
      newSelected.delete(friendId);
    } else {
      newSelected.add(friendId);
    }
    setSelectedFriends(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedFriends.size === filteredFriends.length) {
      setSelectedFriends(new Set());
    } else {
      setSelectedFriends(new Set(filteredFriends.map(f => f.id)));
    }
  };

  const handleUnfriendSelected = async () => {
    if (selectedFriends.size === 0) return;
    
    // Safety check
    if (selectedFriends.size > MAX_BATCH_SIZE) {
      alert(`For safety, you can only unfriend ${MAX_BATCH_SIZE} people at once. Please select fewer friends.`);
      return;
    }

    setShowConfirmation(true);
  };

  const confirmUnfriend = async () => {
    setShowConfirmation(false);
    setIsProcessing(true);
    setProcessedCount(0);

    const selectedFriendsList = Array.from(selectedFriends);
    
    for (let i = 0; i < selectedFriendsList.length; i++) {
      const friendId = selectedFriendsList[i];
      const friend = friends.find(f => f.id === friendId);
      
      try {
        // Call the unfriend function
        await onUnfriend(friendId, friend);
        setProcessedCount(i + 1);
        
        // Remove from selected list
        setSelectedFriends(prev => {
          const newSet = new Set(prev);
          newSet.delete(friendId);
          return newSet;
        });

        // Delay between requests to avoid rate limiting
        if (i < selectedFriendsList.length - 1) {
          await new Promise(resolve => setTimeout(resolve, DELAY_BETWEEN_ACTIONS));
        }
      } catch (error) {
        console.error(`Failed to unfriend ${friend?.name}:`, error);
        alert(`Failed to unfriend ${friend?.name}. Stopping process.`);
        break;
      }
    }

    setIsProcessing(false);
    setProcessedCount(0);
  };

  if (!friends || friends.length === 0) {
    return (
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">
          Friends Manager
        </h2>
        <div className="text-center py-8">
          <p className="text-secondary-600 dark:text-secondary-400">
            No friends data available. Please connect your extension and sync data first.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">
          Friends Manager
        </h2>
        <div className="text-sm text-secondary-500 dark:text-secondary-400">
          Total: {friends.length} | Selected: {selectedFriends.size} | Filtered: {filteredFriends.length}
        </div>
      </div>

      {/* Safety Warning */}
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
        <div className="flex items-start">
          <svg className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <div>
            <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-300">Use Responsibly</h3>
            <p className="text-sm text-yellow-700 dark:text-yellow-400 mt-1">
              • Review each selection carefully before unfriending
              • Maximum {MAX_BATCH_SIZE} friends per batch for safety
              • Actions cannot be easily undone
              • Consider messaging friends before unfriending
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search friends..."
            className="w-full px-4 py-2 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Sort */}
        <select
          className="px-4 py-2 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="name">Sort by Name</option>
          <option value="mutual">Sort by Mutual Friends</option>
        </select>

        {/* Filter */}
        <select
          className="px-4 py-2 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
          value={filterBy}
          onChange={(e) => setFilterBy(e.target.value)}
        >
          <option value="all">All Friends</option>
          <option value="mutual">Has Mutual Friends</option>
          <option value="no_mutual">No Mutual Friends</option>
        </select>

        {/* Actions */}
        <div className="flex space-x-2">
          <button
            onClick={handleSelectAll}
            className="px-3 py-2 text-sm bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300 rounded-lg hover:bg-secondary-200 dark:hover:bg-secondary-600"
          >
            {selectedFriends.size === filteredFriends.length ? 'Deselect All' : 'Select All'}
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center mb-6">
        <div className="text-sm text-secondary-600 dark:text-secondary-400">
          {selectedFriends.size > 0 && (
            <span>{selectedFriends.size} friend{selectedFriends.size !== 1 ? 's' : ''} selected</span>
          )}
        </div>
        <div className="flex space-x-3">
          {selectedFriends.size > 0 && (
            <button
              onClick={handleUnfriendSelected}
              disabled={isProcessing}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {isProcessing ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing ({processedCount}/{selectedFriends.size})
                </>
              ) : (
                <>
                  <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a2 2 0 01-2-2M5 12H3l4-4 4 4h-2a4 4 0 01-4 4z" />
                  </svg>
                  Unfriend Selected ({selectedFriends.size})
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Friends List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
        {filteredFriends.map((friend) => (
          <div
            key={friend.id}
            className={`border rounded-lg p-4 cursor-pointer transition-colors ${
              selectedFriends.has(friend.id)
                ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                : 'border-secondary-200 dark:border-secondary-700 hover:border-secondary-300 dark:hover:border-secondary-600'
            }`}
            onClick={() => handleSelectFriend(friend.id)}
          >
            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                checked={selectedFriends.has(friend.id)}
                onChange={() => handleSelectFriend(friend.id)}
                className="mt-1 h-4 w-4 text-red-600 focus:ring-red-500 border-secondary-300 rounded"
              />
              
              <div className="flex-shrink-0">
                {friend.profilePicture ? (
                  <img
                    src={friend.profilePicture}
                    alt={friend.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-full bg-secondary-200 dark:bg-secondary-600 flex items-center justify-center">
                    <svg className="h-6 w-6 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                )}
              </div>
              
              <div className="flex-grow min-w-0">
                <h4 className="text-sm font-medium text-secondary-900 dark:text-white truncate">
                  {friend.name}
                </h4>
                {friend.username && (
                  <p className="text-xs text-secondary-500 dark:text-secondary-400 truncate">
                    @{friend.username}
                  </p>
                )}
                <div className="mt-1 text-xs text-secondary-500 dark:text-secondary-400">
                  {friend.mutualFriendsCount ? (
                    <span>{friend.mutualFriendsCount} mutual friends</span>
                  ) : (
                    <span>No mutual friends</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-secondary-800 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
              Confirm Unfriend Action
            </h3>
            <p className="text-secondary-600 dark:text-secondary-400 mb-4">
              You are about to unfriend {selectedFriends.size} people. This action cannot be easily undone.
            </p>
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded p-3 mb-4">
              <p className="text-sm text-red-700 dark:text-red-300">
                ⚠️ Friends will be removed permanently. You'll need to send new friend requests to reconnect.
              </p>
            </div>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowConfirmation(false)}
                className="px-4 py-2 text-secondary-600 dark:text-secondary-400 hover:text-secondary-800 dark:hover:text-secondary-200"
              >
                Cancel
              </button>
              <button
                onClick={confirmUnfriend}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium"
              >
                Yes, Unfriend {selectedFriends.size} People
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacebookFriendsManager;
