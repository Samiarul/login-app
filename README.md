# Login App — React + Spring Boot + MongoDB

A full login/register system:
- **Frontend**: React (CRA) with React Router
- **Backend**: Spring Boot REST API with JWT auth, BCrypt password hashing
- **Database**: MongoDB (`users` collection)

## Project structure
```
login-app/
├── backend/    Spring Boot API (Java 17, Maven)
└── frontend/   React app
```

## 1. Backend setup

Requirements: Java 17+, Maven, a running MongoDB instance (local or Atlas).

```bash
cd backend
mvn spring-boot:run
```

Runs on `http://localhost:8080`.

By default it connects to `mongodb://localhost:27017/loginapp`
(see `src/main/resources/application.properties`). To use MongoDB Atlas or a
different host, update `spring.data.mongodb.uri`.

**Important:** before deploying anywhere real, change `jwt.secret` in
`application.properties` to a long random value (don't commit the real one to git).

### Endpoints
| Method | Endpoint             | Body                                   | Description         |
|--------|-----------------------|-----------------------------------------|----------------------|
| POST   | `/api/auth/register`  | `{ username, email, password }`         | Create a new account, returns JWT |
| POST   | `/api/auth/login`     | `{ username, password }`                | Log in, returns JWT |

Both return: `{ "token": "...", "username": "...", "email": "..." }`

## 2. Frontend setup

Requirements: Node.js 18+.

```bash
cd frontend
npm install
npm start
```

Runs on `http://localhost:3000` and talks to the backend at `http://localhost:8080`.

## How auth works
1. User registers or logs in → backend returns a JWT.
2. Frontend stores the JWT in `localStorage`.
3. Every subsequent API call attaches `Authorization: Bearer <token>` (see `src/services/authService.js`).
4. Backend's `JwtAuthFilter` validates the token on each request to a protected endpoint.
5. `/dashboard` in the frontend is a protected route — it redirects to `/login` if there's no token.

## Notes / things you'll likely want to adjust
- Passwords are hashed with BCrypt before being stored — never stored in plain text.
- Username and email are unique-indexed in MongoDB.
- Token expiry defaults to 24h (`jwt.expiration-ms` in `application.properties`).
- CORS is currently locked to `http://localhost:3000` — update `app.cors.allowed-origins` for other environments.
- There's no refresh-token flow or "remember me" yet — the JWT just expires and the user has to log in again.
- No email verification or password reset flow — add if you need it.
