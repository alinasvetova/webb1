const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
  });

app.post('/calculate-bmi', (req, res) => {
  let weight = parseFloat(req.body.weight);
  let height = parseFloat(req.body.height);

  if (!weight || !height || weight <= 0 || height <= 0) {
    return res.send(`
      <!doctype html>
      <html><head><link rel="stylesheet" href="/style.css"></head>
      <body><div class="container">
        <h2 style="color:red">Please enter valid values</h2>
        <a href="/">Go back</a>
      </div></body></html>
    `);
  }

  // allow cm input
  if (height > 3) height = height / 100;

  const bmi = weight / (height * height);

  let category = '';
  let color = '';

  if (bmi < 18.5) { category = 'Underweight'; color = 'blue'; }
  else if (bmi < 24.9) { category = 'Normal weight'; color = 'green'; }
  else if (bmi < 29.9) { category = 'Overweight'; color = 'orange'; }
  else { category = 'Obese'; color = 'red'; }

  res.send(`
    <!doctype html>
    <html>
    <head>
      <meta charset="UTF-8" />
      <title>BMI Result</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <div class="container">
        <h1>BMI: ${bmi.toFixed(2)}</h1>
        <h2 style="color:${color}">${category}</h2>
        <a href="/">Calculate again</a>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});