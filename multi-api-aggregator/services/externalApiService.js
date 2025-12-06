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
    "https://api.agify.io/?name=mariyam",
    "https://api.genderize.io/?name=yamina",
    "https://api.nationalize.io/?name=yamini",
    "https://httpbin.org/get"
  ];

  // Fire all APIs in parallel
  const requests = apiUrls.map(url => axios.get(url));

  const results = await Promise.allSettled(requests);

  let finalResponse = {};

  results.forEach((result, index) => {
    finalResponse[`api_${index + 1}`] =
      result.status === "fulfilled"
        ? result.value.data
        : { error: "API failed" };
  });

  return finalResponse;
}

module.exports = { fetchMultipleAPIs };
