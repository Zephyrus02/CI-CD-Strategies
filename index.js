const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ message: 'Hello from Node.js Express server running in Docker!' });
});

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
