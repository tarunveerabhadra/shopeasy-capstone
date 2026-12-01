# ShopEasy Sweets — Full-Stack E-Commerce Application

A full-stack online chocolate and candy store built as a B.Tech final-year capstone project using **Spring Boot**, **Angular**, and **MySQL**.

## Tech Stack
- **Backend:** Java, Spring Boot, Spring Data JPA, Jakarta Bean Validation, BCrypt (`spring-security-crypto`)
- **Frontend:** Angular, TypeScript, HTML5, CSS3
- **Database:** MySQL (`shopeasy_db`)

## Key Features
- **Role-Based Access Control:** Separate dashboards and backend endpoint protection for `ADMIN` and `USER` roles.
- **Authentication:** Secure registration and login with BCrypt password hashing and DTO responses (`UserResponse`) to prevent password exposure.
- **Admin Dashboard:** Full CRUD management for chocolates and candies with server-side input validation.
- **User Dashboard:** 3-column storefront featuring live search, category filtering, wishlist management, order history, and a real-time shopping cart.

## Project Structure
```text
shopeasy-capstone/
├── shopeasy-backend/    # Spring Boot REST API (Port 8080)
└── shopeasy-frontend/   # Angular Web Application (Port 4200)
