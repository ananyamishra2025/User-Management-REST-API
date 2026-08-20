# User Management REST API

A production-ready, lightweight RESTful API built with **Node.js** and the **Express framework** for managing User entity records (`name`, `email`, `age`). Designed with clean architecture, strict input validation, JSON data persistence, interactive Swagger OpenAPI documentation, a human-centered Web Directory dashboard, and an importable Postman Collection.

---

## 🌟 Key Features

- **Full CRUD Operations**: Create (`POST`), Read (`GET` list & by ID), Update (`PUT` full & `PATCH` partial), and Delete (`DELETE`) users.
- **Search, Filtering & Pagination**: Query users using `?search=`, `?sortBy=`, `?order=`, `?page=`, and `?limit=`.
- **Validation Middleware**: Uses `express-validator` to enforce non-empty names, valid email formats, unique email constraints, and positive integer age limits (0–120).
- **Centralized Error Handling**: Standardized JSON responses for `400 Bad Request`, `404 Not Found`, `405 Method Not Allowed`, and `500 Internal Server Error`.
- **Data Persistence**: In-memory repository synchronized with JSON file storage ([`data/users.json`](file:///d:/Internship/SayKet%20Systems/User%20Management%20REST%20API/data/users.json)). Zero external database setup required.
- **Human-Centered Web Interface**: Clean, authentic user directory UI with initial avatars, age filtering tabs, real-time activity feed, inline toast notifications, and interactive API response console.
- **Postman Integration**: Pre-built Postman Collection ([`User_Management_API.postman_collection.json`](file:///d:/Internship/SayKet%20Systems/User%20Management%20REST%20API/User_Management_API.postman_collection.json)) with automated test assertions.
- **Interactive OpenAPI Documentation**: Swagger UI served directly at `/api-docs`.
- **Automated Test Suite**: Supertest & Jest integration tests covering 100% of endpoints.

---

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Middleware**: `cors`, `dotenv`, `express-validator`, `swagger-ui-express`
- **Utilities**: `uuid`
- **Testing**: Jest, Supertest

---

## 📂 Project Structure

```text
User Management REST API/
├── data/
│   └── users.json                  # Persistent JSON storage file
├── src/
│   ├── middleware/
│   │   ├── errorHandler.js          # Centralized error middleware
│   │   └── validateUser.js          # express-validator rules
│   ├── models/
│   │   └── userStore.js             # Data access layer & file sync
│   ├── public/
│   │   └── index.html               # Human-centered web dashboard & API console
│   ├── routes/
│   │   └── userRoutes.js            # Express CRUD router
│   ├── app.js                       # Express app & Swagger UI configuration
│   └── server.js                    # HTTP server entrypoint
├── tests/
│   └── userApi.test.js              # Jest & Supertest integration test suite
├── User_Management_API.postman_collection.json  # Importable Postman Collection
├── .env                             # Environment configuration
├── .env.example                     # Environment template
├── .gitignore                       # Git ignore rules
├── package.json
└── README.md
```

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch the Application
```bash
npm start
```
*For development mode with automatic restart:*
```bash
npm run dev
```

The application will start at `http://localhost:3000`:
- **Web Directory & Dashboard**: [http://localhost:3000/](http://localhost:3000/)
- **Swagger OpenAPI Docs**: [http://localhost:3000/api-docs](http://localhost:3000/api-docs)
- **Health Check**: [http://localhost:3000/health](http://localhost:3000/health)

---

## 📬 API Endpoint Documentation

| Method | Endpoint Path | Description | Request Body / Parameters | Success Status |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/health` | Server health and uptime status | None | `200 OK` |
| **GET** | `/api/users` | List users (supports search & pagination) | Query params: `?search=`, `?page=`, `?limit=` | `200 OK` |
| **GET** | `/api/users/:id` | Retrieve single user by ID | Path parameter: `id` | `200 OK` / `404` |
| **POST** | `/api/users` | Create a new user record | `{ "name": "...", "email": "...", "age": 28 }` | `201 Created` / `400` |
| **PUT** | `/api/users/:id` | Full update of user record | All fields: `{ "name" }`, `{ "email" }`, `{ "age" }` | `200 OK` / `400` / `404` |
| **PATCH** | `/api/users/:id` | Partial update of user record | Any of: `{ "name" }`, `{ "email" }`, or `{ "age" }` | `200 OK` / `400` / `404` |
| **DELETE**| `/api/users/:id` | Delete user record by ID | Path parameter: `id` | `200 OK` / `404` |
| **POST** | `/api/users/reset`| Reset store to default seed users | None | `200 OK` |

---

## 📮 Testing with Postman

1. Open **Postman**.
2. Click **Import** (top left).
3. Select the file [`User_Management_API.postman_collection.json`](file:///d:/Internship/SayKet%20Systems/User%20Management%20REST%20API/User_Management_API.postman_collection.json) from the repository root.
4. Execute individual requests or use the **Collection Runner** to run the complete automated test suite in Postman.

---

## 🧪 Running Automated Unit & Integration Tests

Execute the automated test suite powered by Jest and Supertest:

```bash
npm test
```
