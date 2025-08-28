const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "../frontend")));

// Store access info in memory (for demo purposes)
let accessInfo = null;

// POST /access-control
app.post("/access-control", (req, res) => {
  const { name, accessCode } = req.body;
  console.log(name, accessCode);
  // if (!name || !accessCode) {
  //   return res.status(400).json({ error: "Missing name or access code" });
  // }

  accessInfo = { name, accessCode };

  res.status(200).json({ message: "Access granted" });
});

// GET /get-accessinfo
// app.get("/get-accessinfo", (req, res) => {
//   console.log("get request");
//   res.json({ accessInfo });
// });

// SSE Method

app.get("/get-accessinfo", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.write("\n\n");
  const sendMessage = () => {
    console.log("writing");
    const data = accessInfo ? JSON.stringify(accessInfo) : "null";
    res.write(`accessInfo: ${data}\n\n`);
    if (accessInfo) {
      clearInterval(intervalId);
      res.end(); // Close the connection
      console.log("SSE closed after sending data");
      accessInfo = null;
    }
  };

  const intervalId = setInterval(sendMessage, 2000); // Send every 2 seconds
  req.on("close", () => {
    console.log("Closing");
    clearInterval(intervalId);
    res.end();
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
