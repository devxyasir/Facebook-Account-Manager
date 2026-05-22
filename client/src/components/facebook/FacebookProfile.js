import React from 'react';

const FacebookProfile = ({ profile }) => {
  // If no profile data is available yet
  if (!profile) {
    return (
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6 text-center">
        <div className="flex justify-center">
          <div className="w-24 h-24 rounded-full bg-secondary-200 dark:bg-secondary-700 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-secondary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>
        <h3 className="mt-4 text-xl font-semibold text-secondary-900 dark:text-white">No Profile Connected</h3>
        <p className="mt-2 text-secondary-600 dark:text-secondary-400">
          Install the Chrome extension and connect your Facebook account to view your profile information.
        </p>
        <button className="mt-4 btn btn-primary">
          Connect Facebook
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md">
      {/* Cover Photo */}
      <div className="h-32 sm:h-48 bg-primary-100 dark:bg-primary-900 rounded-t-lg relative">
        {profile.coverPhoto && (
          <img 
            src={profile.coverPhoto} 
            alt="Cover" 
            className="w-full h-full object-cover rounded-t-lg"
          />
        )}
      </div>
      
      {/* Profile Info */}
      <div className="px-6 pb-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-12 sm:-mt-16 mb-6">
          {/* Profile Picture */}
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white dark:border-secondary-800 bg-white dark:bg-secondary-700 overflow-hidden">
            {profile.profilePicture ? (
              <img 
                src={profile.profilePicture} 
                alt={profile.name || 'Profile Picture'} 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-secondary-200 dark:bg-secondary-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-secondary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            )}
          </div>
          
          {/* Name and Basic Info */}
          <div className="text-center sm:text-left sm:ml-4 mt-4 sm:mt-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-secondary-900 dark:text-white">
              {profile.name || 'Facebook User'}
            </h1>
            {profile.username && (
              <p className="text-secondary-600 dark:text-secondary-400">
                @{profile.username}
              </p>
            )}
          </div>
        </div>
        
        {/* Profile Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
              About
            </h3>
            <ul className="space-y-3">
              {profile.email && (
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary-500 dark:text-secondary-400 mt-0.5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                  <span className="text-secondary-600 dark:text-secondary-400">{profile.email}</span>
                </li>
              )}
              {profile.birthday && (
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary-500 dark:text-secondary-400 mt-0.5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z" />
                  </svg>
                  <span className="text-secondary-600 dark:text-secondary-400">{profile.birthday}</span>
                </li>
              )}
              {profile.gender && (
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary-500 dark:text-secondary-400 mt-0.5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="text-secondary-600 dark:text-secondary-400">{profile.gender}</span>
                </li>
              )}
              {profile.location && (
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary-500 dark:text-secondary-400 mt-0.5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-secondary-600 dark:text-secondary-400">{profile.location}</span>
                </li>
              )}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
              Stats
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-secondary-50 dark:bg-secondary-700/50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  {profile.friendsCount || 0}
                </div>
                <div className="text-sm text-secondary-600 dark:text-secondary-400">Friends</div>
              </div>
              <div className="bg-secondary-50 dark:bg-secondary-700/50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  {profile.followersCount || 0}
                </div>
                <div className="text-sm text-secondary-600 dark:text-secondary-400">Followers</div>
              </div>
              <div className="bg-secondary-50 dark:bg-secondary-700/50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  {profile.postsCount || 0}
                </div>
                <div className="text-sm text-secondary-600 dark:text-secondary-400">Posts</div>
              </div>
              <div className="bg-secondary-50 dark:bg-secondary-700/50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  {profile.likesCount || 0}
                </div>
                <div className="text-sm text-secondary-600 dark:text-secondary-400">Likes</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Last Updated Info */}
        {profile.lastUpdated && (
          <div className="mt-6 text-sm text-secondary-500 dark:text-secondary-400">
            Last updated: {new Date(profile.lastUpdated).toLocaleString()}
          </div>
        )}
        
        <div className="mt-6">
          <button className="btn btn-primary">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh Data
          </button>
        </div>
      </div>
    </div>
  );
};

export default FacebookProfile;
