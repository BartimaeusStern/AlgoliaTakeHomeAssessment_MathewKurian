import algoliasearch from "algoliasearch";

// Retrieve user's index name and action choice from command line
const args = process.argv.slice(2);

// Print out usage instructions if user doesn't follow correct format
if (args.length !== 2) {
  console.error("Usage: node indexClearScript.mjs <indexName> <action>");
  console.error("Actions: clear | delete");
  console.error("Example: node indexClearScript.mjs products2 clear");
  process.exit(1);
}

const [indexName, action] = args;

// Validate action choice
if (action !== "clear" && action !== "delete") {
  console.error('Error: Action must be either "clear" or "delete"');
  console.error("Usage: node indexClearScript.mjs <indexName> <action>");
  process.exit(1);
}

// TODO: Replace YourAppID and YourAdminAPIKey with your actual Algolia AppID and Admin API Key here!
const client = algoliasearch('YourAppID', 'YourAdminAPIKey');
const index = client.initIndex(indexName);

console.log(`Processing index: ${indexName}`);
console.log(`Action: ${action}`);

// Execute the requested action. Included error handling for each action.
if (action === "clear") {
  index
    .clearObjects()
    .then(() => {
      console.log(`Index "${indexName}" cleared successfully.`);
    })
    .catch((error) => {
      console.error(`Error clearing index "${indexName}":`, error.message);
      process.exit(1);
    });
} else if (action === "delete") {
  index
    .delete()
    .then(() => {
      console.log(`Index "${indexName}" deleted successfully.`);
    })
    .catch((error) => {
      console.error(`Error deleting index "${indexName}":`, error.message);
      process.exit(1);
    });
}