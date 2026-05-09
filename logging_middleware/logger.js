const axios = require("axios");

const access = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJnYXlhdGhyaWNoaW50YWRhMjVAZ21haWwuY29tIiwiZXhwIjoxNzc4MzA5NDM2LCJpYXQiOjE3NzgzMDg1MzYsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJjNDc3ODBkYS00NDdjLTRlMTYtYjk2YS0zYjBhYTQyYWI2ODgiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJjaGludGFkYSBnYXlhdGhyaSIsInN1YiI6IjM1YTkxZjZkLWMzOTEtNGQ2YS1hOGUzLTUxNjA4MjQ4MzAzOCJ9LCJlbWFpbCI6ImdheWF0aHJpY2hpbnRhZGEyNUBnbWFpbC5jb20iLCJuYW1lIjoiY2hpbnRhZGEgZ2F5YXRocmkiLCJyb2xsTm8iOiIyMzQ4MWEwNTQ1IiwiYWNjZXNzQ29kZSI6ImVKZEN1QyIsImNsaWVudElEIjoiMzVhOTFmNmQtYzM5MS00ZDZhLWE4ZTMtNTE2MDgyNDgzMDM4IiwiY2xpZW50U2VjcmV0IjoiVHh5cHFVellkWkhCaEpjSiJ9.I7JLAEU8hwOp-GY6IIUOrP7PhDCmIzQUqSPCRuG84lQ";

async function Log(stack, level, packageName, message) {

  try {

    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: packageName,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${access}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("Log Created:", response.data);

  } catch (error) {

    console.log(
      "Logging Failed",
      error.response?.data || error.message
    );
  }
}

module.exports = Log;