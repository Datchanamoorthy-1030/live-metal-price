const axios = require("axios");

async function getMetalPrices() {
  const response = await axios.get(
    "https://api.metals.dev/v1/latest",
    {
      params: {
        api_key: process.env.METAL_API_KEY,
        base: "USD",
        symbols: "XAU,XAG"
      }
    }
  );

  return {
    gold: response.data.rates.XAU,
    silver: response.data.rates.XAG,
    time: new Date().toLocaleTimeString()
  };
}

module.exports = { getMetalPrices };
