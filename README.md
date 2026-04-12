💰 Day to Day Expenses Manager

<div align="center">

<img width="2926" height="1126" alt="image" src="https://github.com/user-attachments/assets/25e526d1-8d5c-49fe-8eb8-cc49a32334d4" />


Track spending effortlessly, save smarter, and stay financially organized.

React 
TailwindCSS 
Node.js 
Express.js 
MySQL 
JWT

</div>

📖 About

Day to Day Expenses Manager is a full-stack personal finance web application designed to help individuals track their daily income and expenses. It provides a clean dark UI with real-time charts, custom categories, and multi-period financial summaries — all in one place.

Built solo from scratch — every line of code, every pixel of UI.

✨ Features

- 🔐 Authentication — Secure Register & Login with JWT-based auth
- 📊 Dashboard — Real-time financial overview with Daily, Monthly, Yearly & Custom filters
- 💳 Transactions — Log Income (Credit) and Expense (Debit) entries
- 🏷️ Custom Categories — Create categories with custom colors for income & expense types
- 📈 Charts — Donut chart (category-wise breakdown) + Bar chart (Income vs Expense)
- 📤 Export — Filter and export transaction data
- 👤 Multi-user — Each user sees only their own data
- 📱 Responsive — Collapsible sidebar, works on all screen sizes

  
🖥️ Screenshots

Landing Page
<img width="2762" height="1478" alt="image" src="https://github.com/user-attachments/assets/6b2622ac-a128-475b-8bc1-7bcee421d97f" />
Register
<img width="2748" height="1484" alt="image" src="https://github.com/user-attachments/assets/73f81bfd-e0e3-4d8c-b285-7e9b78d96be7" />
Login
<img width="2770" height="1484" alt="image" src="https://github.com/user-attachments/assets/143ecbe0-cea3-4155-8b17-8f491c4937ae" />
Dashboard (Table)
<img width="2766" height="1408" alt="image" src="https://github.com/user-attachments/assets/27f5f96d-e105-497d-a12e-fce11da7564c" />
Dashboard (Charts)
<img width="2768" height="1488" alt="image" src="https://github.com/user-attachments/assets/5a2bdb0d-14d6-46b6-b52c-59ffb7fc627c" />
Transactions
<img width="2768" height="1494" alt="image" src="https://github.com/user-attachments/assets/bd54143a-cdcc-41ae-848b-d47919c3fc53" />
Settings
<img width="2764" height="1498" alt="image" src="https://github.com/user-attachments/assets/4d5f994a-2e16-4e8d-831e-384f5afb1b30" />

🛠️ Tech Stack
Layer	Technology
Frontend	React.js, Tailwind CSS
Backend	Node.js, Express.js
Database	MySQL
Authentication	JWT (JSON Web Tokens)
Charts	Recharts / Chart.js

📁 Project Structure

day-to-day-expenses/
├── client/                  # React frontend
│   ├── public/
│   └── src/
│       ├── components/      # Reusable UI components
│       ├── pages/           # Landing, Login, Register, Dashboard, Transactions, Settings
│       ├── context/         # Auth context
│       └── App.jsx
│
├── server/                  # Node.js + Express backend
│   ├── config/              # DB config
│   ├── controllers/         # Route controllers
│   ├── middleware/          # JWT auth middleware
│   ├── routes/              # API routes
│   └── index.js
│
└── README.md


🚀 Getting Started

Prerequisites

- Node.js >= 16.x
- MySQL >= 8.x
- npm or yarn

1. Clone the repository

git clone https://github.com/yourusername/day-to-day-expenses.git
cd day-to-day-expenses


2. Setup the Database

Create a MySQL database and import the schema:

CREATE DATABASE expenses_db;


Then run the SQL schema file:

mysql -u root -p expenses_db < server/config/schema.sql


3. Configure Environment Variables

Create a .env file inside the server/ folder:

PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=expenses_db
JWT_SECRET=your_jwt_secret_key


4. Install & Run the Backend

cd server
npm install
npm start


5. Install & Run the Frontend

cd client
npm install
npm start


The app will be available at http://localhost:3000

🔌 API Endpoints

Auth
Method	Endpoint	Description
POST	/api/auth/register	Register a new user
POST	/api/auth/login	Login and receive JWT token

Transactions
Method	Endpoint	Description
GET	/api/transactions	Get all transactions
POST	/api/transactions	Add new transaction
PUT	/api/transactions/:id	Update transaction
DELETE	/api/transactions/:id	Delete transaction

Categories
Method	Endpoint	Description
GET	/api/categories	Get all categories
POST	/api/categories	Add new category
DELETE	/api/categories/:id	Delete category

📊 Dashboard Overview

The dashboard shows a financial summary for the selected time period:

- Available Balance = Total Income − Total Expenses
- Income (Credit) — sum of all credit transactions
- Expense (Debit) — sum of all debit transactions
- Time filters: Custom, Daily, Monthly, Yearly

🤝 Contributing

Contributions, issues and feature requests are welcome!

1. Fork the repository
2. Create your feature branch — git checkout -b feature/amazing-feature
3. Commit your changes — git commit -m 'Add some amazing feature'
4. Push to the branch — git push origin feature/amazing-feature
5. Open a Pull Request

📄 License

This project is licensed under the MIT License.

👨‍💻 Author

Mohamed Yasar Arafat

[LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7449128922237079552/) 
[GitHub](https://github.com/MohamedYasarArafat/DaytoDay-Expense)
<div align="center">


⭐ Star this repo if you found it helpful! ⭐

</div>
