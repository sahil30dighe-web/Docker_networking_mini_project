# Two-Tier Docker Application Deployment on AWS EC2

## Project Overview

This project demonstrates deployment of a Two-Tier Dockerized Web Application on an AWS EC2 Ubuntu instance.

The application consists of:

* Node.js Web Application Container
* MySQL Database Container
* Docker Custom Bridge Network

The frontend provides a Farewell Party Registration Form where user details are stored inside a MySQL database running in a separate Docker container.

---

# Architecture

```text
User Browser
      ↓
AWS EC2 Instance
      ↓
Node.js Container
      ↓
Docker Network
      ↓
MySQL Container
```

---

# Technologies Used

* AWS EC2
* Ubuntu Server
* Docker
* Node.js
* Express.js
* MySQL
* Docker Networking

---

# Features

* Two-Tier Architecture
* Dockerized Node.js Application
* MySQL Database Container
* Container-to-Container Communication
* Custom Docker Bridge Network
* Styled Farewell Registration Page
* Real-time Data Storage

---

# Prerequisites

Before starting, ensure you have:

* AWS Account
* Basic Linux Knowledge
* GitHub Account
* Docker Knowledge

---

# Launch AWS EC2 Instance

## Create EC2 Instance

1. Open AWS Console
2. Search for EC2
3. Click Launch Instance
4. Configure:

| Setting       | Value                     |
| ------------- | ------------------------- |
| Name          | two-tier-docker-app       |
| AMI           | Ubuntu Server 22.04 LTS   |
| Instance Type | t2.micro                  |
| Key Pair      | Create or Select Existing |
| Storage       | Default                   |

---

# Configure Security Group

Allow these inbound rules:

| Type         | Port            |
| ------------ | --------------- |
| SSH          | 22              |
| Custom TCP   | 3000            |
| MySQL/Aurora | 3306 (Optional) |

---

#  Connect to EC2 Instance

Open terminal:

```bash
ssh -i your-key.pem ubuntu@YOUR_PUBLIC_IP
```

Example:

```bash
ssh -i docker-key.pem ubuntu@13.234.xx.xx
```

---

# Update Ubuntu Packages

```bash
sudo apt update
```

```bash
sudo apt upgrade -y
```

---

# Install Docker

```bash
sudo apt install docker.io -y
```

---

# Start Docker Service

```bash
sudo systemctl start docker
```

```bash
sudo systemctl enable docker
```

Check status:

```bash
sudo systemctl status docker
```

---

# Add Ubuntu User to Docker Group

```bash
sudo usermod -aG docker ubuntu
```

Apply changes:

```bash
newgrp docker
```

Verify:

```bash
docker ps
```

---

# Install Git

```bash
sudo apt install git -y
```

Verify:

```bash
git --version
```

---

# Clone GitHub Repository

```bash
git clone https://github.com/alex30dighe-web/Docker_networking_mini_project.git
```

---

# Navigate to Project Folder

```bash
cd Docker_networking_mini_project/app
```

---

# Build Docker Image

```bash
docker build -t two-tier-node-app .
```

Verify image:

```bash
docker images
```

---

# Create Docker Network

```bash
docker network create two-tier-network
```

Verify:

```bash
docker network ls
```

---

# Run MySQL Container

```bash
docker run -d \
--name mysql-container \
--network two-tier-network \
-e MYSQL_ROOT_PASSWORD=root123 \
-e MYSQL_DATABASE=testdb \
-p 3307:3306 \
mysql:8
```

Verify:

```bash
docker ps
```

---

# Run Node.js Application Container

```bash
docker run -d \
--name app-container \
--network two-tier-network \
-p 3000:3000 \
two-tier-node-app
```

Verify:

```bash
docker ps
```

---

# Check Container Logs

## App Container Logs

```bash
docker logs app-container
```

Expected:

```text
Connected to MySQL
Users table ready
Server running on port 3000
```

---

# Access Application

Open browser:

```text
http://YOUR_PUBLIC_IP:3000
```

You should see the Farewell Party Registration page.

---

# Test Form Submission

Enter:

| Name  | Email                                     |
| ----- | ----------------------------------------- |
| Alex | [alex@gmail.com](mailto:alex@gmail.com) |

Click:

```text
Register Now
```

---

# Verify Data Inside MySQL Container

Enter MySQL container:

```bash
docker exec -it mysql-container mysql -u root -p
```

Password:

```text
root123
```

---

# Verify Database Records

Inside MySQL:

```sql
USE testdb;
```

```sql
SELECT * FROM users;
```

Expected Output:

```text
+----+--------+-------------------+
| id | name   | email             |
+----+--------+-------------------+
| 1  | Alex  | alex@gmail.com   |
+----+--------+-------------------+
```

---

# Docker Commands Used

## List Containers

```bash
docker ps
```

---

## Stop Containers

```bash
docker stop app-container
```

```bash
docker stop mysql-container
```

---

## Remove Containers

```bash
docker rm app-container
```

```bash
docker rm mysql-container
```

---

## Remove Docker Network

```bash
docker network rm two-tier-network
```

---

# Docker Concepts Learned

* Dockerfile
* Docker Images
* Docker Containers
* Docker Networking
* Port Mapping
* Environment Variables
* Container Communication
* MySQL Containerization
* Node.js Containerization

---

# AWS Concepts Learned

* EC2 Instance Launch
* Security Groups
* SSH Connection
* Ubuntu Server Management
* Docker Deployment on Cloud
* Public IP Access

---

# Future Improvements

* Docker Compose
* Docker Volumes
* Nginx Reverse Proxy
* HTTPS Setup
* GitHub Actions CI/CD
* Kubernetes Deployment
* AWS ECS Deployment
* Domain Name Integration

---

# Author

Sahil Dighe
