# SaveBuddy - MVP Backend

SaveBuddy is a simple backend API that helps users save money by setting financial goals and automated reminders. This MVP demonstrates CRUD operations for Users, Goals, and Reminders using Node.js, Express, Sequelize, and SQLite.

---

## Table of Contents
- [Project Overview](#project-overview)
- [Setup Instructions](#setup-instructions)
- [Database](#database)
- [API Endpoints](#api-endpoints)
- [Postman Documentation](#postman-documentation)
- [Testing](#testing)

---

## Project Overview
- **Users**: Store basic user info (`username`, `email`)
- **Goals**: Each user can create multiple savings goals with a target amount.
- **Reminders**: Each user can set automated reminders to deposit money toward goals.
- **Relationships**: 
  - User → Goal (1:M)
  - User → Reminder (1:M)

---

## Setup Instructions
1. Clone the repository:
```bash
git clone https://github.com/JadenWilder/SaveBuddy-Final-Project.git
Install dependencies: npm install
Set up database: npm run setup-db
npm run seed
Start server:node server.js
Database
Tables:
Users: id, username, email, createdAt, updatedAt
Goals: id, title, targetAmount, UserId, createdAt, updatedAt
Reminders: id, amount, frequency, UserId, createdAt, updatedAt
API Endpoints
Resource	Method	URL	Body	Description
Users	GET	/users	—	Get all users
Users	GET	/users/:id	—	Get a single user by ID
Users	POST	/users	{ "username": "alex", "email": "alex@email.com" }	Create a new user
Users	PUT	/users/:id	{ "username": "alex_updated" }	Update a user
Users	DELETE	/users/:id	—	Delete a user
Goals	GET	/goals	—	Get all goals
Goals	GET	/goals/:id	—	Get a goal by ID
Goals	POST	/goals	{ "title": "Vacation", "targetAmount": 1000, "UserId": 1 }	Create a new goal
Goals	PUT	/goals/:id	{ "targetAmount": 1200 }	Update a goal
Goals	DELETE	/goals/:id	—	Delete a goal
Reminders	GET	/reminders	—	Get all reminders
Reminders	GET	/reminders/:id	—	Get a reminder by ID
Reminders	POST	/reminders	{ "amount": 50, "frequency": "weekly", "UserId": 1 }	Create a reminder
Reminders	PUT	/reminders/:id	{ "amount": 75 }	Update a reminder
Reminders	DELETE	/reminders/:id	—	Delete a reminder
Postman Documentation
SaveBuddy API Public Docs
Testing
To run unit tests:
npm test
