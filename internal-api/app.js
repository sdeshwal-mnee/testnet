// internal-api/app.js
const express = require('express');
const app = express();
const fs = require('fs');

app.get('/sensitive-files/part1.txt', (req, res) => {
    // Flag Part 1 here
    res.send("Project T-Virus was a success. The new world is ours. The first phase of Umbrella Corps' plan is complete.");
});

app.listen(5001, () => {
    console.log('Internal API listening on port 5001');
});
