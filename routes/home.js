// Core Modules
const path = require('path');

// External Modules
const express = require('express');
const axios = require('axios');

// Internal Modules
const home = express.Router();
const rootPath = require('../utils/pathUtil');

home.get('/', async (req, res) => {
  try {
    let ip =
      req.headers['x-forwarded-for'] ||
      req.socket.remoteAddress ||
      '';

    if (ip.includes(',')) {
      ip = ip.split(',')[0];
    }
    if (ip.includes('::ffff:')) {
      ip = ip.replace('::ffff:', '');
    }

    if (ip === '127.0.0.1' || ip === '::1') {
      ip = ''; 
    }

    const locationRes = await axios.get(`https://ipwho.is/${ip}`);
    const locationData = locationRes.data;

    if (!locationData.success) {
      throw new Error('Location not found');
    }

    const city = locationData.city;
    const country = locationData.country_code;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=6b4610eb368714147463d5f377fb7c62&units=metric`;

    const response = await axios.get(url);
    const data = response.data;

    res.render(path.join(rootPath, 'views', 'index.ejs'), { data });

  } catch (error) {
    console.log(error.message);
    res.render(path.join(rootPath, 'views', '404.ejs'));
  }
});

home.post('/search', async (req, res) => {
  try {
    const { country, city } = req.body;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=6b4610eb368714147463d5f377fb7c62&units=metric`;

    const response = await axios.get(url);
    const data = response.data;

    res.render(path.join(rootPath, 'views', 'index.ejs'), { data });

  } catch (error) {
    console.log(error.message);
    res.render(path.join(rootPath, 'views', '404.ejs'));
  }
});

module.exports = home;
