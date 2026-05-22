import React from 'react';

const AboutPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-secondary-900 dark:text-white mb-6">About Facebook Manager</h1>
      
      <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-4">Our Mission</h2>
        <p className="text-secondary-700 dark:text-secondary-300 mb-4">
          Facebook Manager provides powerful tools to help you take control of your Facebook presence. 
          We believe in giving users more control over their data and social media experience.
        </p>
        
        <h2 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-4 mt-8">Features</h2>
        <ul className="list-disc pl-6 space-y-2 text-secondary-700 dark:text-secondary-300">
          <li>View and manage your Facebook profile information</li>
          <li>Clean up your friends list with smart filtering options</li>
          <li>Manage followers and follow requests</li>
          <li>Organize and export your messages</li>
          <li>Manage page likes and follows</li>
          <li>Control your Facebook data with powerful export tools</li>
          <li>Safely delete old posts and content</li>
        </ul>
        
        <h2 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-4 mt-8">Privacy & Security</h2>
        <p className="text-secondary-700 dark:text-secondary-300 mb-4">
          Your privacy is our top priority. Facebook Manager operates with these principles:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-secondary-700 dark:text-secondary-300">
          <li>Your data never leaves your browser unless explicitly exported by you</li>
          <li>We use a secure browser extension to access your Facebook data</li>
          <li>No data is stored on our servers - everything stays local to your device</li>
          <li>All actions require your explicit confirmation</li>
          <li>We follow Facebook's rate limits to ensure your account stays in good standing</li>
        </ul>
        
        <h2 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-4 mt-8">How It Works</h2>
        <div className="space-y-4">
          <div className="flex items-start">
            <div className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 mt-1">1</div>
            <div>
              <h3 className="font-medium text-secondary-900 dark:text-white">Install our Chrome extension</h3>
              <p className="text-secondary-700 dark:text-secondary-400 text-sm">
                Our secure extension connects to Facebook to access your data while respecting privacy boundaries.
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 mt-1">2</div>
            <div>
              <h3 className="font-medium text-secondary-900 dark:text-white">Log in to Facebook</h3>
              <p className="text-secondary-700 dark:text-secondary-400 text-sm">
                Sign in to your Facebook account as normal through your browser.
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 mt-1">3</div>
            <div>
              <h3 className="font-medium text-secondary-900 dark:text-white">Sync your data</h3>
              <p className="text-secondary-700 dark:text-secondary-400 text-sm">
                Click the extension icon and sync your data to the Facebook Manager dashboard.
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 mt-1">4</div>
            <div>
              <h3 className="font-medium text-secondary-900 dark:text-white">Manage your Facebook experience</h3>
              <p className="text-secondary-700 dark:text-secondary-400 text-sm">
                Use our powerful tools to clean up, organize, and take control of your Facebook presence.
              </p>
            </div>
          </div>
        </div>
        
        <h2 className="text-2xl font-semibold text-secondary-900 dark:text-white mb-4 mt-8">Contact Us</h2>
        <p className="text-secondary-700 dark:text-secondary-300 mb-4">
          Have questions, suggestions, or need help? Contact our support team:
        </p>
        <p className="text-blue-600 dark:text-blue-400">
          <a href="mailto:support@facebookmanager.com" className="hover:underline">support@facebookmanager.com</a>
        </p>
      </div>
      
      <div className="text-center text-secondary-500 dark:text-secondary-400 text-sm mt-8">
        <p>Facebook Manager v1.0.0 | © 2023 | Not affiliated with Facebook, Inc.</p>
        <p className="mt-2">Facebook is a registered trademark of Meta Platforms, Inc.</p>
      </div>
    </div>
  );
};

export default AboutPage;
