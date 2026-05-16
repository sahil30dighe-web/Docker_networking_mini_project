# Two Tier Docker Application

A simple Two-Tier Dockerized Web Application using:

- Node.js
- MySQL
- Docker Networking

## Project Architecture

Browser → Node.js Container → MySQL Container

## Features

- Farewell Party Registration Form
- Data stored in MySQL Database
- Docker Custom Bridge Network
- Container-to-Container Communication
- Node.js Backend
- MySQL Database Container

---

## Technologies Used

- Node.js
- Express.js
- MySQL
- Docker

---

## Docker Concepts Used

- Dockerfile
- Docker Images
- Docker Containers
- Docker Networking
- Port Mapping
- Environment Variables

---

## Project Structure

```bash
Docker_network_mini_project/
│
└── app/
    ├── Dockerfile
    ├── package.json
    ├── server.js
    └── public/
        └── index.html
```

---

## Create Docker Network

```bash
docker network create two-tier-network
```

---

## Run MySQL Container

```bash
docker run -d \
--name mysql-container \
--network two-tier-network \
-e MYSQL_ROOT_PASSWORD=root123 \
-e MYSQL_DATABASE=testdb \
-p 3307:3306 \
mysql:8
```

---

## Build Docker Image

```bash
cd app
```
```bash

docker build -t two-tier-node-app .
```

---

## Run App Container

```bash
docker run -d \
--name app-container \
--network two-tier-network \
-p 3000:3000 \
two-tier-node-app
```

---

## Open Application

```bash
http://localhost:3000
```

---

## Verify Database Data

```bash
docker exec -it mysql-container mysql -u root -p
```

Password:

```bash
root123
```

SQL Commands:

```sql
USE testdb;

SELECT * FROM users;
```

---

## Author

Sahil Dighe
