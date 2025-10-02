import algoliasearch from "algoliasearch/lite";
import instantsearch from "instantsearch.js";
import {
  searchBox,
  hits,
  pagination,
  refinementList,
  configure,
} from "instantsearch.js/es/widgets";
import insightsClient from "search-insights";
import resultHit from "../templates/result-hit";

// Initializing Algolia Insights
insightsClient("init", {
  appId: "65LKK1VKZA",
  apiKey: "da5841259f22db0a51754f98a9c30c8d",
});

// Used to set a consistent user token if one not already set
if (!insightsClient("getUserToken")) {
  const userToken = `user-${Math.random().toString(36).slice(2, 11)}`;

  insightsClient("setUserToken", userToken);
}

/**
 * @class ResultsPage
 * @description Instant Search class to display content on main page
 */
class ResultPage {
  constructor() {
    // I set userToken to null here, as I plan to use the Algolia Insights getUserToken function to set it later.
    this._userToken = null;
    // We use this boolean to track if the user has entered text in the search box, and drive event logic off it later.
    this._hasSearchText = false;
    // Store item data for easy access to price information
    this._itemsData = new Map();

    this._registerClient();
    this._registerWidgets();
    this._startSearch();
  }

  /**
   * @private
   * Handles creating the search client and creating an instance of instant search
   * @return {void}
   */
  _registerClient() {
    this._searchClient = algoliasearch(
      "65LKK1VKZA",
      "da5841259f22db0a51754f98a9c30c8d"
    );

    this._searchInstance = instantsearch({
      indexName: "products",
      searchClient: this._searchClient,
      insights: true,
    });
  }

  /**
   * @private
   * Adds widgets to the Algolia instant search instance
   * @return {void}
   */
  _registerWidgets() {
    this._searchInstance.addWidgets([
      searchBox({
        placeholder: "Search for products here...",
        container: "#searchbox",
      }),
      hits({
        container: "#hits",
        templates: {
          item: resultHit,
        },
        transformItems: (items) => {
          // Store item data for easy access to price information
          items.forEach((item) => {
            this._itemsData.set(item.objectID, {
              price: item.price,
              name: item.name,
            });
          });
          
          return items.map((item) => ({
            ...item,
            url: `/products/${item.objectID}`,
            // I include __queryID here so that we can track the queryID of the search that generated the result. Otherwise, it'll get lost during the transformation process.
            __queryID: item.__queryID,
          }));
        },
      }),
      pagination({
        container: "#pagination",
      }),
      refinementList({
        container: "#brand-facet",
        attribute: "brand",
      }),
      refinementList({
        container: "#categories-facet",
        attribute: "categories",
      }),
      configure({
        clickAnalytics: true,
      }),
    ]);
  }

  /**
   * @private
   * Starts instant search after widgets are registered
   * @return {void}
   */
  _startSearch() {
    this._searchInstance.start();

    // Set up search input tracking
    this._setupSearchInputTracking();

    // Event listener for button clicks - I attach it after search starts to ensure DOM is ready
    const hitsContainer = document.querySelector("#hits");
    if (hitsContainer) {
      hitsContainer.addEventListener("click", this._handleAddToCart);
    } else {
      console.error("Hits container not found.");
    }
  }

  /**
   * @private
   * Sets up simple search input tracking
   * @return {void}
   */
  _setupSearchInputTracking() {
    setTimeout(() => {
      const searchInput = document.querySelector(
        '#searchbox input[type="search"]'
      );
      if (searchInput) {
        searchInput.addEventListener("input", (event) => {
          // I use the trim() function to remove any whitespace from the input, and then check if the length is greater than 0 to determine if the user has entered text.
          this._hasSearchText = event.target.value.trim().length > 0;
        });
      }
    }, 100);
  }

  // Handles conversion events
  _handleAddToCart = (event) => {
    const button = this._findClickedButton(event);
    if (!button) return;

    const { objectID, queryID } = this._extractButtonData(button);
    if (!objectID || !queryID) return;

    // Used to get the position of the item to include in event data
    const position = this._getItemPosition(button);
    this._sendInsightsEvent(button, objectID, queryID, position);
  };

  /**
   * @private
   * Finds the clicked button from the event target
   */
  _findClickedButton(event) {
    // Check if the clicked element is a button and either a cart or view button
    if (
      event.target.tagName === "BUTTON" &&
      (event.target.classList.contains("result-hit__cart") ||
        event.target.classList.contains("result-hit__view"))
    ) {
      console.log("Direct button click detected");
      return event.target;
    }

    console.log("No matching button found, ignoring click");
    return null;
  }

  /**
   * @private
   * Extracts objectID and queryID from button dataset
   */
  _extractButtonData(button) {
    console.log("Button classes:", button.className);
    console.log("Button dataset:", button.dataset);

    const objectID = button.dataset.objectId;
    const queryID = button.dataset.queryId;

    if (!objectID || !queryID) {
      console.error("Missing objectID or queryID");
      return { objectID: null, queryID: null };
    }

    return { objectID, queryID };
  }

  /**
   * @private
   * Gets the user token for Algolia Insights (cached)
   */
  _getUserToken() {
    // Return cached token if available
    if (this._userToken) {
      return this._userToken;
    }

    // Fetch and cache the token
    const userToken = insightsClient("getUserToken");
    if (!userToken) {
      console.error("User token is not set.");
      return null;
    }

    this._userToken = userToken;
    return userToken;
  }

  /**
   * @private
   * Calculates the position of the item in search results
   */
  _getItemPosition(button) {
    const resultHitContainer = button.closest(".result-hit");
    const allResults = document.querySelectorAll("#hits .result-hit");
    let position = 1; // Default to 1 if not found

    for (let i = 0; i < allResults.length; i++) {
      if (allResults[i] === resultHitContainer) {
        position = i + 1; // 1-based position
        break;
      }
    }

    console.log("Item position in results:", position);
    return position;
  }

  /**
   * @private
   * Sends the appropriate Algolia Insights event based on button type
   */
  _sendInsightsEvent(button, objectID, queryID, position) {
    if (button.classList.contains("result-hit__cart")) {
      this._sendAddToCartEvent(objectID, queryID);
    } else if (button.classList.contains("result-hit__view")) {
      this._sendViewEvent(objectID, queryID, position);
    }
  }

  /**
   * @private
   * Sends add to cart event to Algolia Insights
   */
  _sendAddToCartEvent(objectID, queryID) {
    // Use the search state boolean to drive logic
    const priceData = this._getPriceData(objectID);

    if (this._hasSearchText) {
      this._sendAnalyticsEvent("addedToCartObjectIDsAfterSearch", {
        eventName: "Product Added to Cart After Search",
        index: "products",
        objectIDs: [objectID],
        queryID,
        objectData: priceData ? [priceData] : undefined,
        value: priceData ? priceData.price : 0,
        currency: "USD",
      });
    } else if (!this._hasSearchText) {
      this._sendAnalyticsEvent("addedToCartObjectIDs", {
        eventName: "Product Added to Cart After Browsing",
        index: "products",
        objectIDs: [objectID],
        objectData: priceData ? [priceData] : undefined,
        value: priceData ? priceData.price : 0,
        currency: "USD",
      });
    }
  }

  /**
   * @private
   * Sends view event to Algolia Insights
   */
  _sendViewEvent(objectID, queryID, position) {
    // Use the search state boolean to drive logic
    if (this._hasSearchText) {
      this._sendAnalyticsEvent("clickedObjectIDsAfterSearch", {
        eventName: "Product Viewed After Search",
        index: "products",
        objectIDs: [objectID],
        positions: [position],
        queryID,
      });
    } else if (!this._hasSearchText) {
      this._sendAnalyticsEvent("clickedObjectIDs", {
        eventName: "Product Viewed After Browsing",
        index: "products",
        objectIDs: [objectID],
      });
    }
  }

  /**
   * @private
   * Gets price data for a specific product from stored item data
   */
  _getPriceData(objectID) {
    const itemData = this._itemsData.get(objectID);
    
    if (!itemData) {
      console.warn(`Could not find item data for objectID: ${objectID}`);
      return null;
    }

    return {
      price: itemData.price,
      quantity: 1, // Always send 1 since no quantity input in the UI
    };
  }

  /**
   * @private
   * Helper method to send analytics events with automatic user token handling
   */
  _sendAnalyticsEvent(eventType, eventData) {
    const userToken = this._getUserToken();
    if (!userToken) return;

    insightsClient(eventType, {
      ...eventData,
      userToken,
    });
  }
}

export default ResultPage;