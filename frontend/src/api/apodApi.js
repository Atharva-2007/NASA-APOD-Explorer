// src/api/apodApi.js
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function handleResponse(res) {
  if (!res.ok) {
    let errorMsg = "API error";
    try {
      const data = await res.json();
      if (data.error) errorMsg = data.error;
    } catch {
      // ignore
    }
    throw new Error(errorMsg);
  }
  return res.json();
}

export function getTodayApod() {
  return fetch(`${BASE_URL}/apod/today`).then(handleResponse);
}

export function getApodByDate(date) {
  return fetch(`${BASE_URL}/apod?date=${date}`).then(handleResponse);
}

export function getRecentApod(days = 10) {
  return fetch(`${BASE_URL}/apod/recent?days=${days}`).then(handleResponse);
}

export function getApodRange(start, end) {
  return fetch(`${BASE_URL}/apod/range?start=${start}&end=${end}`).then(
    handleResponse
  );
}
