# Student Management System – Spring Boot REST API

## Project Overview

The Student Management System is a RESTful web application developed using Spring Boot. It manages student records and provides secure authentication and role-based authorization using Spring Security and JWT.

## Technologies Used

- Java 17
- Spring Boot 3.4.0
- Spring Security 6
- Spring Data JPA
- MySQL
- Maven
- JWT (JSON Web Token)
- BCrypt Password Encoder
- Postman
- Git and GitHub

## Features

### 1. User Authentication
- User registration
- User login
- Password encryption using BCrypt
- JWT token generation and validation

### 2. Role-Based Authorization

Two user roles are supported:

| Role | Permissions |
|---|---|
| USER | View student records |
| ADMIN | Add, view, update and delete student records |

### 3. Student Management
- Add new students
- View all students
- View student by ID
- Update student details
- Delete student records

### 4. Database Management
- MySQL database integration
- Spring Data JPA
- Entity relationships between Student and Course

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |

### Student APIs

| Method | Endpoint | Permission |
|---|---|---|
| POST | `/api/students` | ADMIN |
| GET | `/api/students` | USER, ADMIN |
| GET | `/api/students/{id}` | USER, ADMIN |
| PUT | `/api/students/{id}` | ADMIN |
| DELETE | `/api/students/{id}` | ADMIN |

## Sample JSON Requests

### Register User

```json
{
  "name": "Test User",
  "email": "test@gmail.com",
  "password": "Test@123"
}
```

### Login User

```json
{
  "email": "test@gmail.com",
  "password": "Test@123"
}
```

### Add Student

```json
{
  "name": "Student Name",
  "email": "student@gmail.com",
  "courseId": 1
}
```

## Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE student_management;
```

Configure your database credentials in `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Keep your real database credentials private. Do not commit them to GitHub.

## How to Run the Project

### Step 1: Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the project

```bash
cd studentmanagment
```

### Step 3: Build the project

```bash
mvn clean install
```

### Step 4: Run the application

```bash
mvn spring-boot:run
```

Application runs at:

`http://localhost:8080`

## Testing

All API endpoints can be tested using Postman.

Authentication uses JWT Bearer tokens for protected endpoints.

## Learning Outcomes

- Developed REST APIs using Spring Boot.
- Implemented authentication and authorization.
- Learned JWT-based security.
- Integrated MySQL using Spring Data JPA.
- Implemented role-based access control.
- Tested REST APIs using Postman.

## Author

**Deva**

Student Management System – Java Backend Development Project
