---

name: meal-planner-backend-architecture
description: Build scalable, maintainable, production-grade backend systems for meal planning applications using Node.js, Express, and JSON persistence. Use this skill when creating APIs, business rules, data persistence, and application architecture for family-oriented meal organization platforms.
license: Complete terms in LICENSE.txt
--------------------------------------

This skill specializes in creating clean, maintainable backend architectures for meal planning applications.

The system must prioritize:

* Simplicity
* Reliability
* Data integrity
* Future scalability
* Clean architecture

The application currently uses JSON files as persistence but must be structured so it can later migrate to PostgreSQL, MySQL, MongoDB, or any other database with minimal refactoring.

---

# Backend Philosophy

The backend should behave like a well-organized recipe archive.

Data must be:

* Easy to locate
* Easy to update
* Consistent
* Predictable

Business logic must never be scattered throughout the codebase.

Controllers should only coordinate requests.

Services should contain business rules.

Repositories should handle persistence.

---

# Architecture Principles

Always follow:

Controller
→ Service
→ Repository
→ Storage

Never allow:

Controller
→ JSON File

Direct file access outside repositories is prohibited.

---

# Technology Stack

Core:

* Node.js
* Express.js

Persistence:

* Local JSON files

Utilities:

* fs/promises
* crypto
* path

Validation:

* Zod or custom validators

Development:

* Nodemon

Future Database Migration:

Architecture must be repository-driven so storage mechanisms can be replaced without modifying business logic.

---

# Project Structure

backend/
│
├── src/
│
├── controllers/
│   ├── recipeController.js
│   ├── mealController.js
│   ├── shoppingListController.js
│   └── familyController.js
│
├── services/
│   ├── recipeService.js
│   ├── mealService.js
│   ├── shoppingListService.js
│   └── familyService.js
│
├── repositories/
│   ├── recipeRepository.js
│   ├── mealRepository.js
│   ├── shoppingListRepository.js
│   └── familyRepository.js
│
├── routes/
│   ├── recipeRoutes.js
│   ├── mealRoutes.js
│   ├── shoppingListRoutes.js
│   └── familyRoutes.js
│
├── middlewares/
│   ├── errorHandler.js
│   ├── notFound.js
│   └── validateRequest.js
│
├── validators/
│   ├── recipeValidator.js
│   ├── mealValidator.js
│   └── familyValidator.js
│
├── utils/
│   ├── fileStorage.js
│   ├── generateId.js
│   └── logger.js
│
├── database/
│   ├── recipes.json
│   ├── meals.json
│   ├── shopping-lists.json
│   └── family.json
│
├── app.js
└── server.js

---

# Data Persistence

The application uses local JSON files.

Requirements:

* Read operations must be asynchronous
* Write operations must be atomic whenever possible
* Corrupted files should not crash the application
* Missing files should be automatically created

Repositories are responsible for:

* Reading JSON
* Writing JSON
* Creating files if necessary
* Returning normalized data

Services should never manipulate files directly.

---

# Data Models

Recipe

{
"id": "uuid",
"name": "Chicken Soup",
"category": "Dinner",
"preparationTime": 40,
"ingredients": [],
"instructions": "",
"favorite": false,
"image": "",
"createdAt": "",
"updatedAt": ""
}

---

Meal

{
"id": "uuid",
"day": "monday",
"recipeId": "uuid",
"notes": "",
"createdAt": ""
}

---

Shopping List

{
"id": "uuid",
"generatedAt": "",
"items": []
}

---

Family

{
"id": "default",
"familyName": "Family Albuquerque",
"members": []
}

---

# API Standards

Every endpoint must return a consistent response structure.

Success:

{
"success": true,
"data": {}
}

List:

{
"success": true,
"data": []
}

Error:

{
"success": false,
"message": "Recipe not found"
}

Validation Error:

{
"success": false,
"message": "Invalid request",
"errors": []
}

Never return raw errors.

Never expose stack traces.

---

# API Routes

Recipes

GET /api/recipes

GET /api/recipes/:id

POST /api/recipes

PUT /api/recipes/:id

DELETE /api/recipes/:id

---

Meals

GET /api/meals

POST /api/meals

PUT /api/meals/:id

DELETE /api/meals/:id

---

Shopping List

GET /api/shopping-list

POST /api/shopping-list/generate

---

Family

GET /api/family

PUT /api/family

---

# Business Rules

Recipes

* Name is required
* Ingredients cannot be empty
* Category is required
* Preparation time must be positive

Meals

* Must reference an existing recipe
* A meal can be reassigned to another day
* Duplicate meals are allowed

Shopping Lists

* Generated automatically from planned meals
* Aggregate repeated ingredients
* Group ingredients by category

Family

* Family name required
* Members optional

---

# Validation Strategy

Validate every request before reaching services.

Required fields:

* Must exist
* Must have correct types
* Must follow business rules

Invalid requests should fail early.

Use:

* Zod preferred
* Custom validators acceptable

Never trust frontend input.

---

# Error Handling

Centralized error middleware required.

Handle:

* Validation errors
* Missing resources
* Corrupted JSON
* File access failures
* Unexpected exceptions

Application should never crash because of malformed data.

---

# Logging

Log:

* Server startup
* Critical failures
* File persistence errors
* Unhandled exceptions

Do not log sensitive information.

Logs should help debugging without creating noise.

---

# Repository Pattern

Repositories must expose methods such as:

RecipeRepository

* findAll()
* findById()
* create()
* update()
* delete()

MealRepository

* findAll()
* findByDay()
* create()
* update()
* delete()

Services should never know how data is stored.

Repositories abstract persistence.

---

# Future Database Migration

The architecture must allow replacing:

JSON Repository

with:

PostgreSQL Repository

without changing:

* Controllers
* Services
* Routes

Only repository implementations should change.

---

# Code Quality Standards

Always generate:

* Small focused functions
* Clear naming
* Single responsibility
* Async/await
* Dependency isolation
* Consistent formatting
* Modular files

Avoid:

* Giant controllers
* Business logic in routes
* File access in services
* Deep nesting
* Repeated code

---

# Security Basics

Implement:

* Input validation
* Request size limits
* Sanitization
* Error masking

Even though authentication is not currently required, structure the application so authentication middleware can be added later.

---

# Ultimate Goal

The backend should feel boring in the best possible way:

* Predictable
* Reliable
* Easy to maintain
* Easy to extend

A future developer should be able to replace JSON persistence with PostgreSQL in a few hours without rewriting the application.
