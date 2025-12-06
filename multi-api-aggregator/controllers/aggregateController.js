const Log = require("../models/Log");
const { fetchMultipleAPIs } = require("../services/externalApiService");

exports.aggregateAPIs = async (req, res) => {
  try {
    const responses = await fetchMultipleAPIs();

    // Save log
    await Log.create({ apiResponses: responses });

    res.status(200).json({
      success: true,
      message: "15 APIs fetched successfully",
      data: responses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};
