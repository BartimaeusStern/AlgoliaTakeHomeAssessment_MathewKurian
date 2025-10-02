import algoliasearch from "algoliasearch";
import products from "../data/products.json" assert { type: "json" };

// Instantiate a Client, then connect and authenticate
const algoliaClient = algoliasearch(
  "65LKK1VKZA",
  "ddfdbe17bb31af332eb2cad5697a9cdc"
);

// Initialize the index
const index = algoliaClient.initIndex("products");

// Function to run iterate through products and reduce camera prices by 20%, rounding down
const updatePrices = (products) => {
  return products.map((product) => {
    if (isCameraProduct(product)) {
      return {
        ...product,
        price: applyDiscount(product.price, 20),
      };
    } else {
      return product;
    }
  });
};

const applyDiscount = (price, percent) => {
  return Math.floor(price * (1 - percent / 100));
};

const isCameraProduct = (product) => {
  return (
    Array.isArray(product.categories) &&
    product.categories.includes("Cameras & Camcorders")
  );
};

// Function to fetch and then push up objects to Algolia index
const addProductsToIndex = async () => {
  try {
    const updatedProducts = updatePrices(products);
    const response = await index.saveObjects(updatedProducts, {
      autoGenerateObjectIDIfNotExist: true,
    });
    const updatedCount = updatedProducts.filter(
      (p, i) => p.price !== products[i].price
    ).length;

    console.log("Successfully indexed objects!", response);
    console.log(`${updatedCount} camera products had their prices updated.`);
  } catch (error) {
    console.error("Error indexing objects:", error);
  }
};

addProductsToIndex();