# Unit 3 — Django Student Management API

This unit contains a basic **Student Management API developed using Django** as part of the Backend Development Theory coursework.

The project demonstrates Django project structure, applications, URL routing, function-based views, JSON responses, dynamic URL parameters, and custom middleware.

## Student Details

**Name:** Kanak Shree  
**SAP ID:** 590019239  
**Course:** Backend Development  
**University:** UPES

---

## Objective

The objective of this implementation is to understand:

- Django project architecture
- Django applications
- URL routing
- Function-based views
- `HttpResponse`
- `JsonResponse`
- Dynamic URL parameters
- Application-level URL configuration
- Custom Django middleware
- Request logging
- Response logging
- Request processing-time measurement

---

## Technologies Used

- Python
- Django
- SQLite
- Django Middleware
- HTTP
- JSON
- Git
- GitHub

---

## Project Structure

```text
unit 3/
│
├── django_project/
│   │
│   ├── manage.py
│   ├── db.sqlite3
│   │
│   ├── myproject/
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   │
│   └── students_app/
│       ├── migrations/
│       ├── __init__.py
│       ├── admin.py
│       ├── apps.py
│       ├── middleware.py
│       ├── models.py
│       ├── tests.py
│       ├── urls.py
│       └── views.py
│
└── README.md
```

---

# Django Project Architecture

The project is divided into two main parts:

### `myproject`

This is the main Django project configuration.

It contains:

- Project settings
- Main URL configuration
- WSGI configuration
- ASGI configuration

### `students_app`

This is the Django application responsible for Student Management API functionality.

It contains:

- Views
- Application URLs
- Middleware
- Models
- Admin configuration
- Tests

---

# URL Routing

The main project connects the `/students/` URL prefix to the `students_app`.

```python
path('students/', include('students_app.urls'))
```

Requests beginning with:

```text
/students/
```

are therefore handled by `students_app/urls.py`.

---

# API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/students/` | Return the student list endpoint |
| GET | `/students/<student_id>/` | Return details for the specified student ID |
| GET | `/students/students/` | Return a basic Django text response |
| GET | `/students/students/json/` | Return API information as JSON |
| GET | `/admin/` | Django Admin interface |

---

# Student List Endpoint

The main student list endpoint is:

```text
GET /students/
```

It returns a JSON response containing an empty student list and an endpoint message.

Example response:

```json
{
    "students": [],
    "message": "Student list endpoint"
}
```

This endpoint was tested successfully and returned HTTP status:

```text
200 OK
```

---

# Student Detail Endpoint

The application demonstrates dynamic URL parameters using:

```text
/students/<student_id>/
```

For example:

```text
GET /students/5/
```

returns:

```json
{
    "student_id": 5,
    "message": "Student detail endpoint"
}
```

The `student_id` is obtained directly from the URL and passed to the Django view.

---

# JSON API Information

The project also contains an API information endpoint:

```text
GET /students/students/json/
```

The response contains:

```json
{
    "message": "Welcome to the Student Management API",
    "version": "1.0",
    "status": "running"
}
```

This demonstrates the use of Django's:

```python
JsonResponse
```

---

# Basic HTTP Response

The project also demonstrates a normal Django `HttpResponse`.

Endpoint:

```text
GET /students/students/
```

Response:

```text
Welcome to the Student Management API (Django)
```

This demonstrates the difference between returning a normal HTTP response and returning structured JSON data.

---

# Custom Django Middleware

The project implements a custom middleware called:

```python
SimpleLoggingMiddleware
```

The middleware is located in:

```text
students_app/middleware.py
```

It is used to monitor requests and responses passing through the Django application.

---

## Request Processing Flow

```text
Client / Browser
       |
       v
Django Request
       |
       v
SimpleLoggingMiddleware
       |
       v
URL Routing
       |
       v
Django View
       |
       v
HTTP / JSON Response
       |
       v
SimpleLoggingMiddleware
       |
       v
Client / Browser
```

---

## Request Logging

Before the request reaches the view, the middleware records:

- HTTP request method
- Requested URL/path

The middleware uses:

```python
logger.info("Request: %s %s", request.method, request.get_full_path())
```

---

## Response Logging

After Django processes the request, the middleware records:

- HTTP response status code
- Total request processing time

Processing time is calculated using:

```python
time.perf_counter()
```

and converted to milliseconds.

This demonstrates how middleware can perform application-wide monitoring without changing individual views.

---

# Models

The project contains:

```text
students_app/models.py
```

The current implementation does not define a Student database model.

Therefore, the student endpoints currently demonstrate **API routing and JSON responses** rather than database-backed student CRUD operations.

The student list currently returns:

```json
{
    "students": []
}
```

---

# How to Run

Navigate to the Django project:

```bash
cd "Theory/unit 3/django_project"
```

Activate the virtual environment:

```bash
source venv/bin/activate
```

Check the Django configuration:

```bash
python manage.py check
```

Expected result:

```text
System check identified no issues (0 silenced).
```

Run the development server:

```bash
python manage.py runserver
```

The Django development server will start at:

```text
http://127.0.0.1:8000/
```

---

# Test the API

### Student List

Open:

```text
http://127.0.0.1:8000/students/
```

Expected HTTP status:

```text
200 OK
```

### Student Detail

Open:

```text
http://127.0.0.1:8000/students/5/
```

Expected HTTP status:

```text
200 OK
```

Changing `5` to another integer changes the `student_id` returned by the API.

---

## Root URL Note

The project does not currently define a view for:

```text
/
```

Therefore, opening:

```text
http://127.0.0.1:8000/
```

returns:

```text
404 Not Found
```

This does not affect the Student Management API because its routes are available under `/students/`.

---

# Concepts Demonstrated

- Django project creation
- Django application structure
- URL routing
- `include()`
- Function-based views
- `HttpResponse`
- `JsonResponse`
- JSON APIs
- Dynamic URL parameters
- HTTP GET requests
- HTTP status codes
- Django middleware
- Custom middleware classes
- Request logging
- Response logging
- Request processing-time measurement
- Django development server

---

# Hosting Note

This is a Django backend application and requires a running Python/Django server.

Therefore, the API itself cannot run directly through GitHub Pages.

GitHub Pages can be used to display this documentation, while the Django application must be executed locally or deployed to a backend-compatible hosting service.

---

# Learning Outcomes

Through this implementation, I learned how to:

- Create and organize a Django project
- Create a Django application
- Connect application URLs with project URLs
- Build function-based Django views
- Return JSON responses
- Work with dynamic URL parameters
- Understand Django's request-response cycle
- Create custom middleware
- Log HTTP requests and responses
- Measure request processing time
- Test Django project configuration
- Run and test Django endpoints locally

---

# Conclusion

Unit 3 demonstrates the fundamentals of Django backend development through a simple Student Management API.

The implementation focuses on Django routing, views, JSON responses, dynamic URL parameters, and custom middleware. The `/students/` and `/students/5/` endpoints were successfully tested and returned HTTP `200` responses.

The project also demonstrates how middleware can monitor requests and responses independently of application view logic.

---

## Navigation

⬅️ [Back to Theory](../README.md)

🏠 [Back to Main Repository](../../README.md)

---

## Submitted By

**Kanak Shree**  
**SAP ID:** 590019239  
**Course:** Backend Development  
**University:** UPES