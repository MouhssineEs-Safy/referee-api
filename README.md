# FIFA World Cup 2026 Referee Management API

This is a complete REST API for managing FIFA World Cup 2026 referees, matches, and assignments using Node.js, Express.js, PostgreSQL, and Sequelize ORM.

## Project Architecture (MVC)

- **config/**: Database connection configuration.
- **models/**: Sequelize models and relations (Arbitre, Match, Affectation).
- **controllers/**: Business logic and handlers.
- **routes/**: API route definitions.
- **middlewares/**: Logger, validation, and error handling.

## Requirements

- Node.js (v14+)
- PostgreSQL

## Installation

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the root directory and add your PostgreSQL database credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASS=postgres
   DB_NAME=referee_db
   PORT=3000
   JWT_SECRET=supersecret_fifa_key_2026
   JWT_EXPIRES_IN=1d
   ```
   *Make sure you have created the database `referee_db` in PostgreSQL.*

## How to Run

To run the server in development mode with `nodemon`:

```bash
npm run dev
```

To run in production mode:

```bash
npm start
```

## API Routes

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and get JWT token

*Note: Most routes below (except `GET`) require a valid JWT token (`Bearer <token>`) and Admin role.*

### Arbitres
- `GET /arbitres` - Get all referees
- `GET /arbitres/:id` - Get referee by ID
- `GET /arbitres/:id/matchs` - Get referee with associated matches
- `POST /arbitres` - Create a referee
- `PUT /arbitres/:id` - Update a referee
- `DELETE /arbitres/:id` - Delete a referee

### Matchs
- `GET /matchs` - Get all matches
- `GET /matchs/:id` - Get match by ID
- `GET /matchs/:id/arbitres` - Get match with associated referees
- `POST /matchs` - Create a match
- `PUT /matchs/:id` - Update a match
- `DELETE /matchs/:id` - Delete a match

### Affectations
- `GET /affectations` - Get all assignments
- `GET /affectations/:id` - Get assignment by ID
- `POST /affectations` - Create an assignment
- `PUT /affectations/:id` - Update an assignment
- `DELETE /affectations/:id` - Delete an assignment

## Example Request

**POST /arbitres**
```json
{
  "nom": "Collina",
  "prenom": "Pierluigi",
  "nationalite": "Italy",
  "confederation": "UEFA",
  "categorie": "Central",
  "experience": 25,
  "statut": "retraite"
}
```

## Testing
Import the provided `postman_collection.json` into Postman to test all available endpoints.
