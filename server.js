const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // allows requests from React frontend
app.use(express.json()); // parses JSON bodies

// Example endpoint
app.get('/api/message', (req, res) => {
  res.json({ message: "Hello from backend!" });
});

app.post('/api/submit-code', (req, res) => {
  const {code, language} = req.body;
  console.log("code recieved: ", code);
  console.log("language: ", language);
  res.json({ success: true, message: code})
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});