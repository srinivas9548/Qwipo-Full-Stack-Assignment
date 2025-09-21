# Qwipo Full Stack Assignment - Customer Management Web Application

## 1. Project Introduction

The goal of this project is to build a full-stack web application for managing customer and address information. This document will guide you through the process, from setting up your development environment to implementing the required features.

The application has two main entities:

- **Customer:** Represents a customer with personal details.
- **Multiple Addresses:** A customer can have one or more addresses associated with their profile.

This project includes a backend API to handle business logic and a frontend web interface built with React for users to interact with customer data.

---

## 2. Tech Stack

### Frontend
- **React.js** – For building interactive user interfaces
- **React Router DOM** – For client-side routing
- **Axios** – For HTTP requests to the backend
- **React Icons** – For icons in UI
- **CSS** – For styling components

### Backend
- **Node.js** – JavaScript runtime for server-side development
- **Express.js** – Web framework for creating RESTful APIs
- **SQLite** – Lightweight relational database for storing customers and addresses
- **CORS** – To allow cross-origin requests from the frontend

---

## 3. Features

### Frontend Features
- **Customer Management**
  - View a list of all customers.
  - Search customers by first name, last name, or phone number.
  - Sort customers by name or phone number.
  - Add new customers.
  - Edit existing customer information.
  - Delete customers.

- **Address Management**
  - View all addresses for a specific customer.
  - Add a new address for a customer.
  - Edit existing addresses.
  - Delete addresses.
  
- **User Interface**
  - Responsive design for desktop and mobile.
  - Reusable React components for forms, lists, and tables.
  - Loading spinner while fetching data.
  - Clear feedback for empty lists or no search results.

### Backend Features
- **Customer API**
  - Create, read, update, and delete customers.
  - Validate customer input data (first name, last name, phone number).
  - Search, sort, and paginate customer records.

- **Address API**
  - Add, read, update, and delete addresses for a customer.
  - Validate address input data (address details, city, state, pin code).
  - Automatically delete all addresses when a customer is deleted.
  
- **Error Handling**
  - Returns meaningful error messages for invalid input or not found resources.
  - Handles unique constraints for phone numbers.

---

## 4. Live Demo

[Qwipo Live Demo] [https://srinivas-qwipo-frontend-api.vercel.app/]

---

## 5. Running the Project Locally

#### Backend
1. Navigate to backend:

```bash
cd server
```

2. Install dependencies:

```bash
npm install
```

3. Start server:

```bash
npm start
```

#### Frontend
1. Navigate to frontend:

```bash
cd client
```

2. Install dependencies:

```bash
npm install
```

3. Start server:

```bash
npm start
```

---