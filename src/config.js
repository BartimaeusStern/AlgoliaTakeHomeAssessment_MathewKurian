// Algolia Configuration
// This file contains all configuration values for the application
// You can easily change these values without modifying the main code

export const CONFIG = {
  // Algolia Search Configuration
  ALGOLIA_APP_ID: '65LKK1VKZA',
  ALGOLIA_SEARCH_API_KEY: 'da5841259f22db0a51754f98a9c30c8d',
  ALGOLIA_INDEX_NAME: 'products',
  
  // Optional: Admin API Key (for backend operations)
  // ALGOLIA_ADMIN_API_KEY: 'your_admin_api_key_here',
  
  // Application Settings
  INSIGHTS_ENABLED: true,
  
  // Development Settings
  DEBUG: true
};

// Helper function to get configuration value
export const getConfig = (key) => {
  return CONFIG[key];
};

// Helper function to check if we're in development
export const isDevelopment = () => {
  return CONFIG.DEBUG;
};
