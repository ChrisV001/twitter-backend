# Twitter Clone Backend

A full-featured Twitter clone REST API built with NestJS, TypeScript, and PostgreSQL.

## Description

This is a backend API for a Twitter-like social media application that provides core functionality including user authentication, posting tweets, following users, and liking tweets.

## Features

- **Authentication & Authorization**: JWT-based authentication with Passport.js
- **User Management**: User registration, login, and profile management
- **Tweets**: Create, read, update, and delete tweets
- **Likes**: Like and unlike tweets
- **Follows**: Follow and unfollow users
- **TypeORM Integration**: Database management with PostgreSQL
- **Swagger API Documentation**: Auto-generated API documentation

## Tech Stack

- **Framework**: NestJS 11.x
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Authentication**: JWT + Passport.js
- **Password Hashing**: Bcrypt
- **API Documentation**: Swagger/OpenAPI

## Project Structure

```
src/
├── auth/                  # Authentication module
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── auth.guard.ts
│   └── jwt.strategy.ts
├── modules/
│   ├── users/            # User management
│   ├── tweets/           # Tweet operations
│   ├── likes/            # Like functionality
│   └── follows/          # Follow system
├── app.module.ts
└── main.ts
```

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=twitter_clone

# Application
PORT=3000
NODE_ENV=development
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/ChrisV001/twitter-backend.git
cd twitter-clone-backend
```


2. Install dependencies
```bash
npm install
```

## Running the Application

```bash
npm run start
```

The API will be available at `http://localhost:3000`

## API Documentation

Once the application is running, you can access the Swagger documentation at:

```
http://localhost:3000/api
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user

### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Tweets
- `GET /tweets` - Get all tweets
- `GET /tweets/:id` - Get tweet by ID
- `POST /tweets` - Create a new tweet
- `PUT /tweets/:id` - Update tweet
- `DELETE /tweets/:id` - Delete tweet

### Likes
- `POST /likes/:tweetId` - Like a tweet
- `DELETE /likes/:tweetId` - Unlike a tweet
- `GET /likes/tweet/:tweetId` - Get all likes for a tweet

### Follows
- `POST /follows/:userId` - Follow a user
- `DELETE /follows/:userId` - Unfollow a user
- `GET /follows/followers/:userId` - Get user's followers
- `GET /follows/following/:userId` - Get users that a user follows