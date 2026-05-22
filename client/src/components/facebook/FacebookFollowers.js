import React, { useState } from 'react';

const FacebookFollowers = ({ followers }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  
  // If no followers data is available yet
  if (!followers || followers.length === 0) {
    return (
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">Followers</h2>
        </div>
        <div className="text-center py-8">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-secondary-100 dark:bg-secondary-700 text-secondary-500 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">No Followers Data Available</h3>
          <p className="text-secondary-600 dark:text-secondary-400 max-w-sm mx-auto mb-6">
            Connect your Facebook account through our Chrome extension to view and analyze your followers.
          </p>
          <button className="btn btn-primary">
            Connect Facebook
          </button>
        </div>
      </div>
    );
  }

  // Filter and sort followers based on search term and sort options
  const filteredFollowers = followers
    .filter(follower => 
      follower.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (follower.username && follower.username.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      const aValue = sortBy === 'name' ? a.name : a.followsSince || new Date(0);
      const bValue = sortBy === 'name' ? b.name : b.followsSince || new Date(0);
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  return (
    <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">Followers</h2>
        <span className="text-sm text-secondary-500 dark:text-secondary-400 bg-secondary-100 dark:bg-secondary-700 py-1 px-2 rounded">
          Total: {followers.length}
        </span>
      </div>
      
      {/* Search and Filter */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          {/* Search Input */}
          <div className="relative flex-grow">
            <input
              type="text"
              placeholder="Search followers..."
              className="w-full px-4 py-2 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary-500 dark:text-secondary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          
          {/* Sort Options */}
          <div className="flex space-x-4 text-sm">
            <select
              className="px-3 py-2 rounded-md border border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">Sort by Name</option>
              <option value="followsSince">Sort by Follow Date</option>
            </select>
            
            <button
              className="flex items-center space-x-1 px-3 py-2 rounded-md bg-secondary-100 dark:bg-secondary-700 text-secondary-700 dark:text-secondary-300"
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            >
              <span>{sortOrder === 'asc' ? 'Ascending' : 'Descending'}</span>
              {sortOrder === 'asc' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Followers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredFollowers.map((follower) => (
          <div key={follower.id} className="bg-secondary-50 dark:bg-secondary-700 rounded-lg p-4 flex items-start space-x-3">
            {/* Follower Avatar */}
            <div className="flex-shrink-0">
              {follower.profilePicture ? (
                <img
                  src={follower.profilePicture}
                  alt={follower.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
              ) : (
                <div className="h-12 w-12 rounded-full bg-secondary-200 dark:bg-secondary-600 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-secondary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              )}
            </div>
            
            {/* Follower Info */}
            <div className="flex-grow min-w-0">
              <h4 className="text-secondary-900 dark:text-white font-medium truncate">
                {follower.name}
              </h4>
              {follower.username && (
                <p className="text-sm text-secondary-500 dark:text-secondary-400 truncate">
                  @{follower.username}
                </p>
              )}
              <div className="mt-1 text-xs text-secondary-500 dark:text-secondary-400">
                {follower.followsSince && (
                  <span className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Following since {new Date(follower.followsSince).toLocaleDateString()}
                  </span>
                )}
                {follower.isFollowingBack && (
                  <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary-100 dark:bg-primary-800 text-primary-800 dark:text-primary-200">
                    Follows You
                  </span>
                )}
              </div>
            </div>
            
            {/* Action Button */}
            <button className="text-secondary-500 dark:text-secondary-400 hover:text-secondary-700 dark:hover:text-secondary-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
              </svg>
            </button>
          </div>
        ))}
      </div>
      
      {/* Pagination or Load More (simplified) */}
      {filteredFollowers.length > 0 && (
        <div className="mt-6 flex justify-center">
          <button className="btn btn-secondary">
            Load More
          </button>
        </div>
      )}
      
      {/* No Results */}
      {filteredFollowers.length === 0 && (
        <div className="text-center py-8">
          <p className="text-secondary-600 dark:text-secondary-400">
            No followers match your search criteria.
          </p>
        </div>
      )}
    </div>
  );
};

export default FacebookFollowers;
