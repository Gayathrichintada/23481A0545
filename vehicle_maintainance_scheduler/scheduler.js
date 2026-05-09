const axios = require("axios");

const Log = require("../logging_middleware/logger");


const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJnYXlhdGhyaWNoaW50YWRhMjVAZ21haWwuY29tIiwiZXhwIjoxNzc4MzA5NDM2LCJpYXQiOjE3NzgzMDg1MzYsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJjNDc3ODBkYS00NDdjLTRlMTYtYjk2YS0zYjBhYTQyYWI2ODgiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJjaGludGFkYSBnYXlhdGhyaSIsInN1YiI6IjM1YTkxZjZkLWMzOTEtNGQ2YS1hOGUzLTUxNjA4MjQ4MzAzOCJ9LCJlbWFpbCI6ImdheWF0aHJpY2hpbnRhZGEyNUBnbWFpbC5jb20iLCJuYW1lIjoiY2hpbnRhZGEgZ2F5YXRocmkiLCJyb2xsTm8iOiIyMzQ4MWEwNTQ1IiwiYWNjZXNzQ29kZSI6ImVKZEN1QyIsImNsaWVudElEIjoiMzVhOTFmNmQtYzM5MS00ZDZhLWE4ZTMtNTE2MDgyNDgzMDM4IiwiY2xpZW50U2VjcmV0IjoiVHh5cHFVellkWkhCaEpjSiJ9.I7JLAEU8hwOp-GY6IIUOrP7PhDCmIzQUqSPCRuG84lQ";

async function getDepots() {

  try {

    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/depots",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`
        }
      }
    );

    console.log("Depots Fetched Successfully");

    return response.data.depots;

  } catch (error) {

    console.log(
      "Depots Error:",
      error.response?.data || error.message
    );

    await Log(
      "backend",
      "error",
      "service",
      "Failed to fetch depots"
    );

    return [];
  }
}

async function getVehicles() {

  try {

    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/vehicles",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`
        }
      }
    );

    console.log("Vehicles Fetched Successfully");

    return response.data.vehicles;

  } catch (error) {

    console.log(
      "Vehicles Error:",
      error.response?.data || error.message
    );

    await Log(
      "backend",
      "error",
      "service",
      "Failed to fetch vehicles"
    );

    return [];
  }
}

// 0/1 Knapsack Dynamic Programming
function optimizeVehicles(vehicles, hours) {

  const n = vehicles.length;

  const dp = Array(n + 1)
    .fill()
    .map(() => Array(hours + 1).fill(0));

  for (let i = 1; i <= n; i++) {

    const duration = vehicles[i - 1].Duration;
    const impact = vehicles[i - 1].Impact;

    for (let h = 0; h <= hours; h++) {

      if (duration <= h) {

        dp[i][h] = Math.max(
          impact + dp[i - 1][h - duration],
          dp[i - 1][h]
        );

      } else {

        dp[i][h] = dp[i - 1][h];
      }
    }
  }

  return dp[n][hours];
}

async function runScheduler() {

  try {

    console.log("Scheduler Started");

    await Log(
      "backend",
      "info",
      "service",
      "Scheduler Started"
    );

    const depots = await getDepots();

    const vehicles = await getVehicles();

    console.log("Depots:", depots.length);
    console.log("Vehicles:", vehicles.length);

    for (const depot of depots) {

      const bestImpact = optimizeVehicles(
        vehicles,
        depot.MechanicHours
      );

      console.log(
        `Depot ${depot.ID} -> Max Impact: ${bestImpact}`
      );

      await Log(
        "backend",
        "info",
        "service",
        `Depot ${depot.ID} optimized successfully`
      );
    }

    console.log("\nScheduler Completed");

    await Log(
      "backend",
      "info",
      "service",
      "Scheduler Completed"
    );

  } catch (error) {

    console.log(
      "Scheduler Error:",
      error.response?.data || error.message
    );

    await Log(
      "backend",
      "fatal",
      "service",
      "Scheduler Failed"
    );
  }
}

runScheduler();