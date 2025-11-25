📘 NASA APOD Explorer

A full-stack web application that displays NASA’s Astronomy Picture of the Day (APOD) with a beautiful UI, date search, and gallery view.

Built using:

🔹 Frontend – React, Reactstrap, Bootstrap
🔹 Backend – Node.js, Express
🔹 NASA APOD API
🔹 Local caching to reduce API calls
🔹 Fully responsive & optimized UI

🚀 Features
🔭 Today’s APOD

Shows the current Astronomy Picture of the Day.

Displays image/video, explanation, and copyright.

📅 Search by Date

Pick any date using a date picker.

Fetch APOD for that exact day.

🖼️ Recent Gallery

View APODs for the last N days (default: 9).

Responsive grid layout.

Click card for full details in a modal.

⚙️ Backend API Layer

Secures NASA API key (never exposed to frontend).

Implements caching (TTL + LRU eviction).

Clean REST API endpoints:

GET /api/apod/today

GET /api/apod?date=YYYY-MM-DD

GET /api/apod/recent?days=N

GET /api/apod/range?start=YYYY-MM-DD&end=YYYY-MM-DD

🛠️ Tech Stack
Frontend

React (Vite)

Reactstrap (Bootstrap components)

Bootstrap 5

Modal, Cards, Navbar, Grid layouts

Backend

Node.js

Express.js

Axios

Dotenv

CORS

API

NASA Open API (APOD Endpoint)

📁 Project Structure
nasa-apod-explorer/
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── utils/
│   │   └── index.js
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── views/
    │   ├── api/
    │   ├── assets/
    │   ├── App.jsx
    ├   ├── index.css
    │   └── main.jsx
    ├── .env
    └── package.json
    

⚙️ Installation & Setup
1️⃣ Clone the Repo
git clone https://github.com/YOUR_USERNAME/nasa-apod-explorer.git
cd nasa-apod-explorer

2️⃣ Setup Backend
cd backend
npm install


Create .env:

NASA_API_KEY=YOUR_NASA_API_KEY
PORT=5000
NASA_API_BASE_URL=https://api.nasa.gov/planetary/apod


Start server:

npm run dev


Backend runs on:

http://localhost:5000

3️⃣ Setup Frontend
cd ../frontend
npm install

Create .env:

VITE_API_BASE_URL=http://localhost:5000/api


Start Client:

npm run dev

Frontend runs on:

http://localhost:5173

🔌 REST API Endpoints
GET /api/apod/today

Returns today’s APOD.

GET /api/apod?date=YYYY-MM-DD

APOD for specific date.

GET /api/apod/recent?days=N

Last N days.

GET /api/apod/range?start=YYYY-MM-DD&end=YYYY-MM-DD

Range of APODs.

🧠 Caching Strategy (Backend)

Custom LRU cache using JavaScript Map

TTL: configurable (default 1 hour)

Max entries: configurable

Prevents unnecessary NASA API calls

Automatically refreshes on expiration

🎨 UI Screenshots

<img width="1919" height="927" alt="Screenshot 2025-11-26 005224" src="https://github.com/user-attachments/assets/324a2fe1-f13c-472d-a20d-af68ec674641" />
<img width="1893" height="856" alt="Screenshot 2025-11-26 005257" src="https://github.com/user-attachments/assets/6b0fbb64-bc67-4518-a2f3-b788b5798c01" />
<img width="1905" height="908" alt="Screenshot 2025-11-26 005315" src="https://github.com/user-attachments/assets/60b298d6-8657-4a1d-bbdb-dbed483e2133" />
<img width="1896" height="852" alt="Screenshot 2025-11-26 005327" src="https://github.com/user-attachments/assets/f01cecb2-445c-44ec-abdd-859b60c5ae73" />
<img width="1905" height="909" alt="Screenshot 2025-11-26 005346" src="https://github.com/user-attachments/assets/bbdb6254-bf3a-4956-93a3-d932c4038ffb" />
<img width="1898" height="859" alt="Screenshot 2025-11-26 005357" src="https://github.com/user-attachments/assets/790b0709-8e89-415c-82dc-a4d7e14764b6" />

👨‍💻 Author

Atharva Sambhus
🚀 Full-Stack Developer | React | Node.js
📧 Email: atharvasambhus20072002@gmail.com
🔗 LinkedIn: [my profile](https://www.linkedin.com/in/atharvasambhus/)
