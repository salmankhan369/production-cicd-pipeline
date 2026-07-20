const express = require('express');
const app = express();
const PORT = 3000;

app.get('/healthz', (req, res) => res.status(200).send('OK'));
app.get('/ready', (req, res) => res.status(200).send('Ready'));
app.get('/', (req, res) => res.send('Enterprise Microservice Running Successfully!'));

app.listen(PORT, () => console.log(`App running on port ${PORT}`));