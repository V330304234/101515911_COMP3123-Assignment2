# COMP3123 Assignment 2 

## Description

This is a full stack application  employee manage system. It supports user registration, login and employee crud operations. Users can only manage employees belonging to their account. The application also supports searching and profile picture uploads.

The application is containerized using Docker and Docker Compose.

## Technologies

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- React.js
- Vite
- React Router
- Axios
- bcrypt
- JSON Web Token (JWT)
- Multer
- Helmet
- express-rate-limit
- CORS
- Docker
- Docker Compose

## Project Structure

- `backend/models/` — User and Employee schemas
- `backend/routes/` — User and Employee API endpoints
- `backend/middleware/` — Authentication, request logging, and file upload
- `backend/logs/` — Local request logs
- `backend/uploads/` — Uploaded employee profile pictures
- `backend/server.js` — Backend application setup and server startup
- `frontend/src/components/` — Reusable React components, including protected routes
- `frontend/src/context/` — Authentication context
- `frontend/src/pages/` — Signup, Login, and Dashboard pages
- `frontend/src/services/` — Axios API configuration
- `docker-compose.yml` — Docker services configuration
- `backend/Dockerfile` — Backend Docker configuration
- `frontend/Dockerfile` — Frontend Docker configuration

## Installation

Clone the repository and navigate into the project folder:

```bash
git clone https://github.com/V330304234/101515911_COMP3123-Assignment2.git
cd 101515911_COMP3123-Assignment2
```

Install dependencies separately for the backend and frontend if running without Docker:

```bash
cd backend
npm install
```

```bash
cd ../frontend
npm install
```

## Environment Configuration

Create a `.env` file inside the `backend/` folder.

Configure the following variables:

- `PORT` — Backend server port
- `MONGODB_URI` — MongoDB connection string for the `comp3123_assignment2` database
- `JWT_SECRET` — Secret used to sign and verify JWTs
- `FRONTEND_URL` — Frontend application URL


## Running the Application

The application can be started using Docker Compose from the project root:

```bash
docker compose up --build
```

The application is available at:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8089`



## API Endpoints

Base URL: `http://localhost:8089`

### User

**POST** `/api/v1/user/signup`

Register a user.

**POST** `/api/v1/user/login`

Log in and receive a JWT.

### Employee

**GET** `/api/v1/emp/employees`

Get the logged-in user's employees. Supports searching by name, email, department, and position using the `search` query parameter.

**POST** `/api/v1/emp/employees`

Create an employee.

**GET** `/api/v1/emp/employees/:eid`

Get one employee.

**PUT** `/api/v1/emp/employees/:eid`

Update an employee.

**DELETE** `/api/v1/emp/employees?eid=:eid`

Delete an employee.

**POST** `/api/v1/emp/employees/:eid/photo`

Upload an employee profile picture. The image is sent using the `profile_picture` form-data field.

## Authentication and Security

Passwords are hashed using bcrypt. Login returns a JWT that must be provided as a Bearer token for employee requests.

Protected routes prevent unauthenticated users from accessing the employee dashboard.

Employee records are associated with the user who created them. Queries for employee records check the authenticated user's ID to prevent access to another user's data.

Helmet adds HTTP security headers. Rate limiting is applied to signup and login endpoints.

Multer handles  profile picture uploads and restricts  image types and file sizes.

The API returns JSON errors for invalid inputs, authentication failures, missing resources, duplicate users, rate and server errors.

## Logging

The logger stores request timestamps, HTTP methods, request paths, response status codes, and request duration. Sensitive information like passwords, tokens, and database credentials is not included in logs.

## Health Check

Send a GET request to:

```text
http://localhost:8089/health
```

A successful request returns `200 OK` with a JSON response confirming that the server is running.

## Testing

User signup, login, employee CRUD operations, authentication, ownership protection, validation, rate limiting and the health endpoint can all be tested through Postman