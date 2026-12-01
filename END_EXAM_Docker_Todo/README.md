# Dockerized Todo Application — Backend Development End Exam

## Overview

This project demonstrates the containerization of a Node.js and Express Todo application using Docker.

The application supports persistent Todo storage using a Docker bind mount. Todo data is stored in `/app/data/todos.json` inside the container, while the directory is mapped to the host machine's `docker-data/` directory.

Because the data is stored outside the container through the bind mount, Todo items remain available even after the container is stopped and removed.

## Student Details

**Name:** Kanak Shree  
**SAP ID:** 590019239  
**Course:** Backend Development  
**University:** UPES

## Technologies Used

- Node.js
- Express.js
- JavaScript
- HTML5
- CSS3
- Docker
- Docker Bind Mounts
- JSON File Storage

## Features

- Add Todo tasks
- View Todo tasks
- Mark tasks as completed or pending
- Delete Todo tasks
- REST-style API
- Dockerized Node.js application
- Port mapping
- Persistent data using bind mounts
- Data survives container deletion and recreation

## Project Structure

```text
END_EXAM_Docker_Todo/
│
├── public/
│   ├── index.html
│   └── style.css
│
├── docker-data/
│   └── todos.json
│
├── app.js
├── package.json
├── package-lock.json
├── Dockerfile
├── .dockerignore
└── README.md
```

## Application Architecture

```text
Browser
   |
   | http://localhost:8080
   v
Host Port 8080
   |
   | Docker Port Mapping
   v
Container Port 3000
   |
   v
Node.js + Express
   |
   v
/app/data/todos.json
   |
   | Bind Mount
   v
Host docker-data/todos.json
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/todos` | Retrieve all Todo items |
| POST | `/api/todos` | Add a new Todo |
| PUT | `/api/todos/:id` | Toggle Todo completion status |
| DELETE | `/api/todos/:id` | Delete a Todo |

## Dockerfile

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --omit=dev

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

### Dockerfile Instructions

- `FROM` selects the Node.js base image.
- `WORKDIR /app` sets `/app` as the working directory inside the container.
- `COPY package*.json ./` copies dependency files.
- `RUN npm install --omit=dev` installs application dependencies.
- `COPY . .` copies the application source code.
- `EXPOSE 3000` documents the application container port.
- `CMD ["npm", "start"]` starts the application when the container starts.

## Why `0.0.0.0` Is Used

The Express application listens on:

```javascript
app.listen(3000, "0.0.0.0");
```

`0.0.0.0` allows the application to accept connections through the container's network interface.

Using only `localhost` inside the container could restrict the application to the container's internal loopback interface.

## Build the Docker Image

From the project directory:

```bash
docker build -t todo-app:v1 .
```

Verify the image:

```bash
docker images
```

The image should appear as:

```text
todo-app:v1
```

## Run the Container

```bash
docker run -d \
  --name todo-app \
  -p 8080:3000 \
  -v "$(pwd)/docker-data:/app/data" \
  todo-app:v1
```

### Port Mapping

```text
Host Port 8080
      |
      v
Container Port 3000
```

The application can be opened at:

```text
http://localhost:8080
```

## Persistent Storage

The following bind mount is used:

```bash
-v "$(pwd)/docker-data:/app/data"
```

It maps:

```text
Host Machine                     Docker Container

docker-data/     <----------->    /app/data/
    |
    └── todos.json                   └── todos.json
```

The application writes Todo data to:

```text
/app/data/todos.json
```

Because `/app/data` is mounted to the host `docker-data/` directory, the data is stored outside the container lifecycle.

## Verify the Running Container

```bash
docker ps
```

The port mapping should show:

```text
0.0.0.0:8080->3000/tcp
```

## View Container Logs

```bash
docker logs todo-app
```

Example:

```text
Todo app running on http://0.0.0.0:3000
Persistent data file: /app/data/todos.json
```

## Verify Host Data

```bash
cat docker-data/todos.json
```

Example persisted data:

```json
[
  {
    "title": "Docker Container Working",
    "completed": false
  },
  {
    "title": "Persistent Data Test",
    "completed": false
  }
]
```

## Persistence Test

First, stop and remove the running container:

```bash
docker stop todo-app
docker rm todo-app
```

The container is now deleted.

Verify that the Todo data still exists:

```bash
cat docker-data/todos.json
```

The existing Todo items remain available because the data is stored in the host bind-mounted directory.

Create a new container using the same bind mount:

```bash
docker run -d \
  --name todo-app \
  -p 8080:3000 \
  -v "$(pwd)/docker-data:/app/data" \
  todo-app:v1
```

Open:

```text
http://localhost:8080
```

The previously created Todo items appear again.

This demonstrates that the application data survives container deletion and recreation.

## Access the Running Container

Use:

```bash
docker exec -it todo-app sh
```

Inside the container:

```bash
pwd
```

Output:

```text
/app
```

View application files:

```bash
ls
```

View persistent data:

```bash
cat /app/data/todos.json
```

Exit the container:

```bash
exit
```

## Important Docker Commands Demonstrated

### Build

```bash
docker build -t todo-app:v1 .
```

### Run

```bash
docker run -d \
  --name todo-app \
  -p 8080:3000 \
  -v "$(pwd)/docker-data:/app/data" \
  todo-app:v1
```

### List Running Containers

```bash
docker ps
```

### View Logs

```bash
docker logs todo-app
```

### Execute Command Inside Container

```bash
docker exec -it todo-app sh
```

### Stop Container

```bash
docker stop todo-app
```

### Remove Container

```bash
docker rm todo-app
```

## Persistence Demonstration

```text
Create Todo
     |
     v
/app/data/todos.json
     |
     v
Bind Mount
     |
     v
docker-data/todos.json
     |
     v
Stop Container
     |
     v
Remove Container
     |
     v
Data Still Exists
     |
     v
Create New Container
     |
     v
Mount Same docker-data/
     |
     v
Old Todos Restored
```

## Learning Outcomes

Through this project, I learned:

- How to create a Dockerfile
- How Docker images are built
- Difference between a Docker image and container
- How to run applications inside containers
- Docker port mapping
- Why applications inside containers listen on `0.0.0.0`
- Docker bind mounts
- Persistent data storage
- Container lifecycle management
- How data can survive container deletion
- How to inspect container logs
- How to access a running container using `docker exec`
- How host directories can be mounted inside containers

## Conclusion

The Todo application was successfully containerized using Docker.

The application runs inside a container on port `3000` and is exposed on host port `8080`. A bind mount maps the host `docker-data/` directory to `/app/data` inside the container.

The persistence test confirmed that Todo data remains available even after the original container is stopped and removed. A newly created container using the same bind mount successfully reads the previously stored Todo data.

---

## Author

**Kanak Shree**  
**SAP ID:** 590019239  
**Backend Development — UPES**