
# COMP3123 Assignment 1 — Backend

## Description

A REST API built with Node.js, Express, and MongoDB. It supports user registration, login, and employee CRUD operations. Users can only manage employees belonging to their account.

## Technologies

-   Node.js
    
-   Express.js
    
-   MongoDB Atlas
    
-   Mongoose
    
-   bcrypt
    
-   JSON Web Token (JWT)
    
-   Helmet
    
-   express-rate-limit
    

## Project Structure

-   `models/` — User and Employee schemas
    
-   `routes/` — User and Employee API endpoints
    
-   `middleware/` — Authentication and request logging
    
-   `logs/` — Local request logs
    
-   `server.js` — Application setup and server startup
    

## Installation

Clone the repository and navigate into the project folder:

```
git clone https://github.com/V330304234/101515911_COMP3123-Assignment1.git
cd 101515911_COMP3123-Assignment1
```

Install the dependencies:

```
npm install
```

## Environment Configuration

Create a `.env` file in the project root using `.env.example` as a template.

Configure the following variables:

-   `PORT` — Server port
    
-   `MONGODB_URI` — MongoDB connection string for the `comp3123_assignment1` database
    
-   `JWT_SECRET` — Secret used to sign and verify JWTs
    
-   `JWT_EXPIRES_IN` — Token expiration time
    
-   `NODE_ENV` — Application environment
    

## Running the Application

Start the server using:

```
node server.js
```

## API Endpoints

Base URL: `http://localhost:8089`

### User



POST

`/api/v1/user/signup`

Register a user

POST

`/api/v1/user/login`

Log in and receive a JWT

### Employee


GET

`/api/v1/emp/employees`

Get the logged-in user's employees

POST

`/api/v1/emp/employees`

Create an employee

GET

`/api/v1/emp/employees/:eid`

Get one employee

PUT

`/api/v1/emp/employees/:eid`

Update an employee

DELETE

`/api/v1/emp/employees?eid=:eid`

Delete an employee

## Authentication and Security


Passwords are hashed using bcrypt. Login returns a JWT that must be provided as a Bearer token for employee requests.

  

Employee records are associated with the user who created them. Queries for employee records check the authenticated user's ID to prevent access to another user's data.

  

Helmet adds HTTP security headers. Rate limiting is applied to signup and login endpoints.

  

The API returns JSON errors for invalid inputs, authentication failures, missing resources, duplicate users, rate and server errors.

## Logging
The logger stores request timestamps, HTTP methods, request paths, response status codes and request duration. Sensitive information like passwords, tokens and database credentials are not included in logs.

## Health Check

Send a GET request to:

```
GET http://localhost:8089/health
```

A successful request returns `200 OK` with a JSON response confirming that the server is running.

## Testing

User signup, login, employee CRUD operations, authentication, ownership protection, validation, rate limiting and the health endpoint can all be tested through Postman
