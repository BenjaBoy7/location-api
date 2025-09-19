const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.post('/collect', (req, res) => {
  const { latitude, longitude, referrer } = req.body;
  console.log('📍 New Data:', { latitude, longitude, referrer });
  res.sendStatus(200);
});

app.get('/', (req, res) => {
  res.send('Server is running!');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
