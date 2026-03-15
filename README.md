# Fullstack Banking Application

This is a complete fullstack banking application utilizing **Spring Boot** for the backend REST APIs and **React + Vite** for the frontend SPA.

## Project Structure

- `backend/` - Contains the Java 17 Spring Boot application.
- `frontend/` - Contains the React Vite application.

## Prerequisites
- Java 17+
- Maven 3.8+ (for building the backend)
- Node.js & npm (for running the frontend)

## 1. Running the Backend (Spring Boot)

The backend runs on `http://localhost:8080`.
It uses an in-memory **H2 Database**. You don't need to install any external databases.
Data is volatile and resets when the server is restarted.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Build and run the Spring Boot application using Maven:
   ```bash
   mvn spring-boot:run
   ```
   *Note: If you are using an IDE like IntelliJ or Eclipse, you can simply open the `backend` folder as a project and run `BackendApplication.java`.*

## 2. Running the Frontend (React)

The frontend uses Vite and runs on `http://localhost:5173` by default.

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Features
- **User Authentication:** JWT-based login and registration (Spring Security).
- **Accounts:** A bank account is automatically created upon user registration with a $1000.00 initial balance.
- **Transactions:** Deposit, Withdraw, and Transfer funds between accounts.
- **Modern UI:** Premium glassmorphism design with a responsive layout.
