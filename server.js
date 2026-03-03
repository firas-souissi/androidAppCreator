const express = require('express');
const path = require('path');
const PHONES = require('./models/phones');

const app = express();
const PORT = process.env.PORT || 443;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/phones', (req, res) => {
  res.json(PHONES);
});

app.get('/editor', (req, res) => {
  const { manufacturer, model } = req.query;
  if (!manufacturer || !model) {
    return res.redirect('/');
  }
  res.sendFile(path.join(__dirname, 'public', 'editor.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

