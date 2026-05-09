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
    message: "Backend Working"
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
        title: "Placement Drive",
        message: "Company drive tomorrow"
      },
      {
        id: 2,
        title: "Exam Alert",
        message: "Internal exams next week"
      }
    ]
  });
});

module.exports = router;