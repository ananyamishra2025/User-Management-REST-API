# User Management REST API

A production-ready, lightweight RESTful API built with **Node.js** and the **Express framework** for managing User entities (`name`, `email`, `age`). Features complete CRUD functionality, strict input validation, JSON data persistence, Swagger OpenAPI interactive documentation, a web dashboard, and a pre-configured Postman Collection.

---

## 🚀 Features

- **Full CRUD Endpoints**: Create, Read (List & Single), Update (Full & Partial), and Delete users.
- **Filtering, Sorting & Pagination**: Query users with `?search=`, `?sortBy=`, `?order=`, `?page=`, and `?limit=`.
- **Validation Middleware**: Uses `express-validator` to enforce non-empty names, valid email formats, unique email constraints, and positive integer ages.
- **Centralized Error Handling**: Standardized JSON error responses for 400 Bad Request, 404 Not Found, 405 Method Not Allowed, and 500 Internal Server Error.
- **Data Persistence**: In-memory store with automated JSON file backup (`data/users.json`). Zero database setup required.
- **Postman Integration**: Pre-built Postman v2.1 collection (`User_Management_API.postman_collection.json`) with assertion test scripts.
- **Interactive OpenAPI Documentation**: Swagger UI at `/api-docs`.
- **Visual Web Dashboard**: Interactive UI at `/` for live endpoint testing and real-time user management.
- **Automated Test Suite**: Supertest & Jest integration tests.

---

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Middleware**: `cors`, `dotenv`, `express-validator`, `swagger-ui-express`
- **Utilities**: `uuid`
- **Testing**: Jest, Supertest

---

## 📁 Project Structure

```text
User Management REST API/
├── data/
│   └── users.json                  # Persistent JSON data storage
├── src/
│   ├── middleware/
│   │   ├── errorHandler.js          # Centralized error handling
│   │   └── validateUser.js          # express-validator rules
│   ├── models/
│   │   └── userStore.js             # Data access layer & persistence logic
│   ├── public/
│   │   └── index.html               # Web dashboard & interactive console
│   ├── routes/
│   │   └── userRoutes.js            # Express CRUD routes
│   ├── app.js                       # Express app & Swagger UI setup
│   └── server.js                    # HTTP server entrypoint
├── tests/
│   └── userApi.test.js              # Jest & Supertest integration suite
├── User_Management_API.postman_collection.json  # Postman collection
├── package.json
└── README.md
```

---

## ⚡ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the API Server
```bash
npm start
```
*or for development mode with hot reload:*
```bash
npm run dev
```

The server will launch at `http://localhost:3000`:
- **Web Dashboard**: [http://localhost:3000/](http://localhost:3000/)
- **Swagger Docs**: [http://localhost:3000/api-docs](http://localhost:3000/api-docs)
- **Health Check**: [http://localhost:3000/health](http://localhost:3000/health)

---

## 📬 API Endpoint Documentation

| Method | Endpoint | Description | Request Body | Status Code |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/health` | Server health & uptime check | None | `200 OK` |
| **GET** | `/api/users` | Retrieve all users (supports filtering & pagination) | None | `200 OK` |
| **GET** | `/api/users/:id` | Retrieve single user by ID | None | `200 OK` / `404 Not Found` |
| **POST** | `/api/users` | Create a new user | `{ "name": "...", "email": "...", "age": 28 }` | `201 Created` / `400 Bad Request` |
| **PUT** | `/api/users/:id` | Full update of user record | `{ "name": "...", "email": "...", "age": 29 }` | `200 OK` / `400` / `404` |
| **PATCH** | `/api/users/:id` | Partial update of user fields | Any of: `{ "name" }`, `{ "email" }`, or `{ "age" }` | `200 OK` / `400` / `404` |
| **DELETE**| `/api/users/:id` | Delete user by ID | None | `200 OK` / `404 Not Found` |
| **POST** | `/api/users/reset`| Reset store to initial seed users | None | `200 OK` |

---

## 📮 Testing Endpoints with Postman

1. Open **Postman**.
2. Click **Import** in the top left corner.
3. Select the `User_Management_API.postman_collection.json` file located in the root directory.
4. Run individual requests or use the **Collection Runner** to execute all tests automatically.

### Sample Request & Response Payloads

#### Create User (`POST /api/users`)
**Request Body**:
```json
{
  "name": "Eva Green",
  "email": "eva.green@example.com",
  "age": 30
}
```

**Response (`201 Created`)**:
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": "e4b9c1d2-3f4a-5b6c-7d8e-9f0a1b2c3d4e",
    "name": "Eva Green",
    "email": "eva.green@example.com",
    "age": 30,
    "createdAt": "2026-08-11T13:25:00.000Z",
    "updatedAt": "2026-08-11T13:25:00.000Z"
  }
}
```

#### Validation Error Example (`400 Bad Request`)
```json
{
  "success": false,
  "error": "Validation Error",
  "details": [
    {
      "field": "email",
      "message": "Please provide a valid email address",
      "value": "invalid-email"
    },
    {
      "field": "age",
      "message": "Age must be an integer between 0 and 120",
      "value": -5
    }
  ]
}
```

---

## 🧪 Running Automated Tests

Run the automated integration test suite powered by Jest and Supertest:

```bash
npm test
```
