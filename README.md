# Concurrent Ticket Booking System

## Aim
To create a concurrent ticket booking system with seat locking using Redis.

## Technologies
- Node.js
- Express.js
- Redis
- Artillery

## Run Project

Start Redis:

redis-server

Start server:

node booking-system.js

Test API:

POST http://localhost:3000/api/book

Run load test:

artillery run artillery-test.yml
