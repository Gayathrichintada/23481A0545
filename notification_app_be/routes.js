const express = require("express");
const axios = require("axios");

const router = express.Router();

const Log = require("../logging_middleware/logger");

router.get("/", async (req, res) => {

  await Log(
    "backend",
    "info",
    "route",
    "Home route accessed"
  );

  res.json({
    message: "yes backend working"
  });
});

router.get("/notifications", async (req, res) => {

  await Log(
    "backend",
    "info",
    "controller",
    "Fetching notifications"
  );

  res.json({
    notifications: [
      {
        id: 1,
        title: "drive",
        message: "all the best"
      },
      {
        id: 2,
        title: "result",
        message: "well done"
      }
    ]
  });
});

module.exports = router;