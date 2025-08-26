const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>AutoShip Sync</title></head>
      <body style="font-family: sans-serif; text-align: center; padding-top: 100px;">
        <h1>✅ AutoShip Sync Installed</h1>
        <p>You're now connected to the automation system.</p>
        <p>Version 1.0.0</p>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});