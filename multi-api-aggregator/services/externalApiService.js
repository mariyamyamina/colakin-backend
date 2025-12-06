const axios = require("axios");

async function fetchMultipleAPIs() {
  const apiUrls = [
    "https://api.publicapis.org/entries",
    "https://jsonplaceholder.typicode.com/posts",
    "https://jsonplaceholder.typicode.com/users",
    "https://jsonplaceholder.typicode.com/todos",
    "https://official-joke-api.appspot.com/random_joke",
    "https://dog.ceo/api/breeds/image/random",
    "https://api.chucknorris.io/jokes/random",
    "https://catfact.ninja/fact",
    "https://api.github.com",
    "https://api.coindesk.com/v1/bpi/currentprice.json",
    "https://api.spacexdata.com/v4/launches/latest",
    "https://api.weatherapi.com/v1/current.json?key=demo&q=London",
    "https://api.exchangerate.host/latest",
    "https://api.adviceslip.com/advice",
    "https://httpbin.org/get"
  ];

  try {
    // Fire all APIs in parallel
    const requests = apiUrls.map(url => axios.get(url));
    const results = await Promise.allSettled(requests);

    // Prepare aggregated response
    const finalResponse = {};

    results.forEach((result, index) => {
      finalResponse[`api_${index + 1}`] =
        result.status === "fulfilled"
          ? result.value.data
          : { error: "API failed", reason: result.reason.message };
    });

    return finalResponse;
  } catch (error) {
    console.error("Unexpected error:", error.message);
    return { error: "Unexpected error occurred" };
  }
}

module.exports = { fetchMultipleAPIs };
