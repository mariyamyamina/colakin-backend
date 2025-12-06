const express = require("express");
const router = express.Router();
const { aggregateAPIs } = require("../controllers/aggregateController");

router.get("/aggregate", aggregateAPIs);

module.exports = router;
