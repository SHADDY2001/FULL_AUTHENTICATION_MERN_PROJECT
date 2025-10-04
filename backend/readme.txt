
############################3 Backend Authentication System#######################################

A fully functional **Authentication System** built with **Node.js**, **Express.js**, and **MongoDB**. This backend supports user **Sign Up**, **Login**, and **Logout**, including secure password hashing and session/token management.

---

## Table of Contents

* [Features](#features)
* [Tech Stack](#tech-stack)
* [Installation](#installation)
* [Environment Variables](#environment-variables)
* [Usage](#usage)
* [API Endpoints](#api-endpoints)
* [Security](#security)
* [License](#license)

---

## Features

* User Registration (Sign Up)
* User Authentication (Login)
* User Logout
* Password hashing with **bcryptjs**
* JSON Web Token (JWT) support (if implemented)
* Input validation and error handling
* MongoDB database integration

---

## Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose ODM)
* **Authentication:** bcryptjs for password hashing
* **Environment Variables:** dotenv

---

## Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd <your-project-folder>
```

2. Install dependencies:

```bash
npm install
```

3. Make sure **MongoDB** is running locally or use a cloud database like MongoDB Atlas.

---

## Environment Variables

Create a `.env` file in the root folder and configure:

```env
PORT=5000
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-secret-key>   # Optional if using JWT
```

---

## Usage

Start the server:

```bash
npm start
```

Or, for development with auto-reloading:

```bash
npm run dev
```

Server should run on `http://localhost:5000` (or your specified port).

---

## API Endpoints

### **Auth Routes**

#### Sign Up

```
POST /api/auth/signup
```

**Body:**

```json
{
  "firstname": "John",
  "lastname": "Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "yourpassword"
}
```

**Response:**

* `201 Created` on success
* `400 Bad Request` if input invalid or user exists

---

#### Login

```
POST /api/auth/login
```

**Body:**

```json
{
  "email": "john@example.com",
  "password": "yourpassword"
}
```

**Response:**

* `200 OK` with user info & token (if JWT used)
* `401 Unauthorized` if credentials are wrong

---

#### Logout

```
POST /api/auth/logout
```

**Response:**

* `200 OK` with success message
* Clears session or token

---

## Security

* Passwords are securely hashed using **bcryptjs** before saving to the database.
* (Optional) JWT authentication can be used for session management.
* Input validation prevents malformed or incomplete requests.

---

## Folder Structure

```
backend/
├── controllers/
│   └── auth.controllers.js
├── models/
│   └── usermodel.js
├── routes/
│   └── auth.routes.js
├── server.js
├── package.json
└── .env
```

---

## License

This project is **MIT Licensed**.

---

