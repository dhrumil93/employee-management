# Employee Management Backend

This is the backend service for the Employee Management system, built with [NestJS](https://nestjs.com/) and [MongoDB](https://www.mongodb.com/).

## Architecture

The project follows a Domain-Driven Design (DDD) enterprise architecture:
- Centralized configurations (`@nestjs/config`)
- Repository Pattern to decouple Mongoose logic
- Global Validation Pipes with DTOs
- Automatic API Documentation via Swagger

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas or local MongoDB instance

### Installation

```bash
$ npm install
```

### Configuration
Create a `.env` file in the root directory (refer to `.env.example` if available) and add:
```
MONGODB_URI=your_mongodb_connection_string
PORT=3000
```

### Running the app

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## API Documentation
Once the server is running, you can access the Swagger UI at:
http://localhost:3000/api-doc
