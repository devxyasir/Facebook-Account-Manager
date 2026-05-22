import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const platforms = [
    { id: 'facebook', name: 'Facebook', icon: 'facebook', active: true },
    { id: 'instagram', name: 'Instagram', icon: 'instagram', active: false },
    { id: 'twitter', name: 'Twitter', icon: 'twitter', active: false },
    { id: 'linkedin', name: 'LinkedIn', icon: 'linkedin', active: false },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-2">Dashboard</h1>
        <p className="text-secondary-600 dark:text-secondary-400">
          Manage your social media accounts and view insights.
        </p>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="col-span-1 space-y-6">
          {/* Profile Summary */}
          <div className="card p-6 space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-full bg-secondary-200 dark:bg-secondary-700 flex items-center justify-center overflow-hidden">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-secondary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-secondary-900 dark:text-white">Welcome</h3>
                <p className="text-sm text-secondary-500 dark:text-secondary-400">Connect your accounts to get started</p>
              </div>
            </div>
            
            <Link to="/facebook" className="btn btn-primary w-full flex justify-center">
              Connect Facebook
            </Link>
          </div>

          {/* Platform Selection */}
          <div className="card p-6">
            <h3 className="font-semibold text-secondary-900 dark:text-white mb-4">Platforms</h3>
            <div className="space-y-2">
              {platforms.map(platform => (
                <div 
                  key={platform.id}
                  className={`flex items-center p-3 rounded-lg cursor-pointer ${
                    platform.active 
                      ? 'bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200' 
                      : 'text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-700'
                  }`}
                >
                  <PlatformIcon platform={platform.icon} />
                  <span className="ml-3 font-medium">{platform.name}</span>
                  {platform.active ? (
                    <span className="ml-auto text-xs bg-primary-500 text-white py-1 px-2 rounded-full">Active</span>
                  ) : (
                    <span className="ml-auto text-xs bg-secondary-200 dark:bg-secondary-700 text-secondary-600 dark:text-secondary-400 py-1 px-2 rounded-full">Coming Soon</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card p-6">
            <h3 className="font-semibold text-secondary-900 dark:text-white mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-3 py-2 rounded-lg text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-700">
                <span className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Sync Data
                </span>
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-700">
                <span className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  Configure Alerts
                </span>
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-700">
                <span className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Export Data
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-span-1 lg:col-span-3 space-y-6">
          {/* Tabs */}
          <div className="card">
            <div className="border-b border-secondary-200 dark:border-secondary-700">
              <nav className="flex -mb-px">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`py-4 px-6 font-medium text-sm border-b-2 ${
                    activeTab === 'overview'
                      ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                      : 'border-transparent text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-300'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('connections')}
                  className={`py-4 px-6 font-medium text-sm border-b-2 ${
                    activeTab === 'connections'
                      ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                      : 'border-transparent text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-300'
                  }`}
                >
                  Connections
                </button>
                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`py-4 px-6 font-medium text-sm border-b-2 ${
                    activeTab === 'analytics'
                      ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                      : 'border-transparent text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-300'
                  }`}
                >
                  Analytics
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">Dashboard Overview</h2>
                  
                  {/* Welcome Message */}
                  <div className="bg-primary-50 dark:bg-primary-900/30 border border-primary-100 dark:border-primary-800 rounded-lg p-6">
                    <h3 className="font-semibold text-primary-800 dark:text-primary-300 mb-2">Welcome to SocialManager!</h3>
                    <p className="text-primary-700 dark:text-primary-400">
                      To get started, connect your Facebook account using our Chrome extension. Once connected, you'll have access to powerful
                      tools for managing your social media presence.
                    </p>
                    
                    <div className="mt-4 flex items-center">
                      <Link to="/facebook" className="btn btn-primary">
                        Connect Facebook
                      </Link>
                      <span className="ml-4 text-sm text-primary-700 dark:text-primary-400">
                        Other platforms coming soon!
                      </span>
                    </div>
                  </div>
                  
                  {/* Placeholder Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white dark:bg-secondary-800 rounded-lg shadow p-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">Total Accounts</h3>
                        <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">0</span>
                      </div>
                      <p className="mt-2 text-sm text-secondary-500 dark:text-secondary-400">
                        Connect your first account
                      </p>
                    </div>
                    
                    <div className="bg-white dark:bg-secondary-800 rounded-lg shadow p-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">Total Friends</h3>
                        <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">--</span>
                      </div>
                      <p className="mt-2 text-sm text-secondary-500 dark:text-secondary-400">
                        Connect Facebook to see friends
                      </p>
                    </div>
                    
                    <div className="bg-white dark:bg-secondary-800 rounded-lg shadow p-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">Last Sync</h3>
                        <span className="text-sm font-medium text-secondary-500 dark:text-secondary-400">Never</span>
                      </div>
                      <p className="mt-2 text-sm text-secondary-500 dark:text-secondary-400">
                        No accounts synced yet
                      </p>
                    </div>
                  </div>
                  
                  {/* Get Started Guide */}
                  <div className="bg-white dark:bg-secondary-800 rounded-lg shadow">
                    <div className="px-6 py-4 border-b border-secondary-200 dark:border-secondary-700">
                      <h3 className="font-semibold text-secondary-900 dark:text-white">Getting Started Guide</h3>
                    </div>
                    <div className="p-6">
                      <ol className="list-decimal list-inside space-y-4 text-secondary-600 dark:text-secondary-400">
                        <li>
                          <span className="font-medium text-secondary-900 dark:text-white">Install the Chrome extension</span>
                          <p className="mt-1 ml-5 text-sm">Our extension allows secure access to your Facebook account data.</p>
                        </li>
                        <li>
                          <span className="font-medium text-secondary-900 dark:text-white">Connect your Facebook account</span>
                          <p className="mt-1 ml-5 text-sm">Log in to Facebook and authorize the extension to access your data.</p>
                        </li>
                        <li>
                          <span className="font-medium text-secondary-900 dark:text-white">Explore your dashboard</span>
                          <p className="mt-1 ml-5 text-sm">View insights, friends lists, analytics, and management tools.</p>
                        </li>
                      </ol>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'connections' && (
                <div>
                  <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">Your Connections</h2>
                  
                  <div className="bg-white dark:bg-secondary-800 rounded-lg shadow overflow-hidden">
                    <div className="p-8 text-center">
                      <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-secondary-100 dark:bg-secondary-700 text-secondary-500 dark:text-secondary-400 mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">No Connections Yet</h3>
                      <p className="text-secondary-600 dark:text-secondary-400 max-w-sm mx-auto">
                        Connect your Facebook account to see your friends and followers in one place.
                      </p>
                      <div className="mt-6">
                        <Link to="/facebook" className="btn btn-primary">
                          Connect Facebook
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'analytics' && (
                <div>
                  <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-4">Analytics</h2>
                  
                  <div className="bg-white dark:bg-secondary-800 rounded-lg shadow overflow-hidden">
                    <div className="p-8 text-center">
                      <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-secondary-100 dark:bg-secondary-700 text-secondary-500 dark:text-secondary-400 mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">No Analytics Data Available</h3>
                      <p className="text-secondary-600 dark:text-secondary-400 max-w-sm mx-auto">
                        Connect your Facebook account to start tracking engagement metrics and audience growth.
                      </p>
                      <div className="mt-6">
                        <Link to="/facebook" className="btn btn-primary">
                          Connect Facebook
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper component for platform icons
const PlatformIcon = ({ platform }) => {
  switch (platform) {
    case 'facebook':
      return (
        <svg className="w-6 h-6 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      );
    case 'instagram':
      return (
        <svg className="w-6 h-6 text-[#E4405F]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      );
    case 'twitter':
      return (
        <svg className="w-6 h-6 text-[#1DA1F2]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      );
    case 'linkedin':
      return (
        <svg className="w-6 h-6 text-[#0A66C2]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      );
    default:
      return <div className="w-6 h-6"></div>;
  }
};

export default DashboardPage;
