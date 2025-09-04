# Student Records API

This project is a simple REST API built with Express.js and MySQL to manage student and course records. 
It supports full CRUD operations for students and courses, allowing users to create, read, update, and delete records.

## Setup

1. Clone the repository:
   git clone https://github.com/Charcoal25/lab-crud-api.git

2. Navigate to the project folder:
   cd lab-crud-api

3. Install dependencies:
   npm install

4. Create a `.env` file based on `.env.example` and set your database credentials.

## Running the Server

Start the development server:

Server will run on `http://localhost:4000`.

## Endpoints

### Students
- `POST /api/students` → Create a new student
- `GET /api/students` → List all students
- `GET /api/students/:id` → Get a student by ID
- `PUT /api/students/:id` → Update a student by ID
- `DELETE /api/students/:id` → Delete a student by ID

### Courses
- `POST /api/courses` → Create a new course
- `GET /api/courses` → List all courses
- `GET /api/courses/:id` → Get a course by ID
- `PUT /api/courses/:id` → Update a course by ID
- `DELETE /api/courses/:id` → Delete a course by ID

### Health
- `GET /api/health` → Check server status

