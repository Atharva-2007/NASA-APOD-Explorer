// src/services/apodService.js
const axios = require("axios");
const ApodCache = require("../utils/cache");

const NASA_API_BASE_URL = process.env.NASA_API_BASE_URL;
const NASA_API_KEY = process.env.NASA_API_KEY;

const cache = new ApodCache({ ttlMs: 60 * 60 * 1000, maxSize: 100 });

async function fetchApod(params = {}) {
  const cacheKey = JSON.stringify(params);

  const cacheData = cache.get(cacheKey);
  if (cacheData) {
    return cacheData;
  }

  try {
    const response = await axios.get(NASA_API_BASE_URL, {
      params: {
        api_key: NASA_API_KEY,
        ...params,
      },
    });

    cache.set(cacheKey, response.data);
    return response.data;
  } catch (err) {
    console.error("Error calling NASA API:", err.response?.data || err.message);
    throw new Error("Failed to fetch data from NASA");
  }
}

async function getTodayApod() {
  return fetchApod({});
}

async function getApodByDate(date) {
  return fetchApod({ date });
}

async function getApodRange(start, end) {
  return fetchApod({
    start_date: start,
    end_date: end,
  });
}

async function getRecentApod(days = 10) {
  const today = new Date();
  const end = today.toISOString().slice(0, 10);

  const startDate = new Date(today);
  startDate.setDate(today.getDate() - (days - 1));
  const start = startDate.toISOString().slice(0, 10);

  const result = await getApodRange(start, end);
  return Array.isArray(result) ? result.reverse() : [result];
}

module.exports = {
  getTodayApod,
  getApodByDate,
  getApodRange,
  getRecentApod,
};
