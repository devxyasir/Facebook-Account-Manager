import React, { useState } from 'react';

const FacebookMessages = ({ messages }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  
  // If no messages data is available yet
  if (!messages || messages.length === 0) {
    return (
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">Messages</h2>
        </div>
        <div className="text-center py-8">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-secondary-100 dark:bg-secondary-700 text-secondary-500 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">No Messages Available</h3>
          <p className="text-secondary-600 dark:text-secondary-400 max-w-sm mx-auto mb-6">
            Connect your Facebook account through our Chrome extension to view and manage your messages.
          </p>
          <button className="btn btn-primary">
            Connect Facebook
          </button>
        </div>
      </div>
    );
  }

  // Filter and sort messages based on search term and sort options
  const filteredMessages = messages
    .filter(message => 
      message.contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const aValue = sortBy === 'date' ? new Date(a.lastMessageDate) : a.contact.name;
      const bValue = sortBy === 'date' ? new Date(b.lastMessageDate) : b.contact.name;
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  return (
    <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">Messages</h2>
        <span className="text-sm text-secondary-500 dark:text-secondary-400 bg-secondary-100 dark:bg-secondary-700 py-1 px-2 rounded">
          Total: {messages.length}
        </span>
      </div>
      
      {/* Search and Filter */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          {/* Search Input */}
          <div className="relative flex-grow">
            <input
              type="text"
              placeholder="Search messages..."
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
              <option value="date">Sort by Date</option>
              <option value="name">Sort by Name</option>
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

      {/* Messages List */}
      <div className="space-y-3">
        {filteredMessages.map((message) => (
          <div key={message.id} className="bg-secondary-50 dark:bg-secondary-700 rounded-lg p-4 hover:bg-secondary-100 dark:hover:bg-secondary-600 transition">
            <div className="flex items-start space-x-3">
              {/* Contact Avatar */}
              <div className="flex-shrink-0">
                {message.contact.profilePicture ? (
                  <img
                    src={message.contact.profilePicture}
                    alt={message.contact.name}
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
              
              {/* Message Content */}
              <div className="flex-grow min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-secondary-900 dark:text-white font-medium truncate">
                    {message.contact.name}
                  </h4>
                  <span className="text-xs text-secondary-500 dark:text-secondary-400 ml-2">
                    {new Date(message.lastMessageDate).toLocaleString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
                <p className="text-sm text-secondary-600 dark:text-secondary-300 truncate">
                  {message.isFromMe && <span className="mr-1 font-medium">You:</span>}
                  {message.lastMessage}
                </p>
                <div className="mt-1 flex justify-between items-center">
                  <div className="flex items-center">
                    {message.unreadCount > 0 && (
                      <span className="inline-flex items-center justify-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 dark:bg-primary-800 text-primary-800 dark:text-primary-200 mr-2">
                        {message.unreadCount}
                      </span>
                    )}
                    {message.hasAttachments && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-secondary-500 dark:text-secondary-400 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                      </svg>
                    )}
                  </div>
                  <div className="text-xs text-secondary-500 dark:text-secondary-400">
                    {message.messageCount} messages
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Pagination or Load More (simplified) */}
      {filteredMessages.length > 0 && (
        <div className="mt-6 flex justify-center">
          <button className="btn btn-secondary">
            Load More
          </button>
        </div>
      )}
      
      {/* No Results */}
      {filteredMessages.length === 0 && (
        <div className="text-center py-8">
          <p className="text-secondary-600 dark:text-secondary-400">
            No messages match your search criteria.
          </p>
        </div>
      )}
    </div>
  );
};

export default FacebookMessages;
