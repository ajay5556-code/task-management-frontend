# Task Management System – Frontend

A modern and responsive Task Management application built using React, Vite, Tailwind CSS, and Axios.

## Features

- User Registration and Login
- JWT Authentication
- Protected Dashboard
- Create, Read, Update and Delete Tasks
- Task Status Management
- Pagination
- Status Filtering
- Responsive UI
- Secure API Communication

## Tech Stack

- React
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- Lucide React

## Backend Integration

This frontend communicates with the Spring Boot REST API.

Backend Repository: https://github.com/ajay5556-code/task-management-system-java

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/ajay5556-code/task-management-frontend.git
```

### 2. Navigate to Project

```bash
cd task-management-frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Frontend runs at:

http://localhost:5173

## API Configuration

The Vite development server proxies `/api` requests to:

http://localhost:8080

Make sure the Spring Boot backend is running before using the application.

## Authentication

JWT token is stored in browser localStorage and automatically attached to protected API requests using Axios interceptors.

## Author

Ajay Malviya

GitHub: https://github.com/ajay5556-code