// backend/routes/api.js - VULNERABLE CODE
const express = require('express');
const router = express.Router();
const fetch = require('node-fetch');

router.get('/travel/check', async (req, res) => {
  const zoneId = req.query.zone_id;
  // This is the flawed validation. It only checks if it's not a number, but allows URLs
  if (isNaN(zoneId)) {
      // Flawed business logic allows a full URL here, leading to SSRF
      const response = await fetch(`http://${zoneId}`); 
      const data = await response.text();
      return res.send(data);
  }
  
  // Normal, non-vulnerable flow
  // ...
});
