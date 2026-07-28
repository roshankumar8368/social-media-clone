# GameLog — Social Media Clone

A full-stack social media platform for gamers to discover, track, and review their game library. Users can log games with statuses and ratings, search for titles, explore movies, and manage their profile — all backed by a secure, email-verified authentication system.

---

## Tech Stack

### Frontend
| Technology | Version |
|---|---|
| React | 19 |
| React Router DOM | 7 |
| Axios | 1.x |
| Vite | 8 (beta) |

### Backend
| Technology | Version |
|---|---|
| Java | 17 |
| Spring Boot | 3.2.3 |
| Spring Security (BCrypt) | — |
| Spring Data JPA | — |
| Spring Mail | — |
| MySQL | — |

---

## Features

- **User Registration & Login** — Secure sign-up with BCrypt password hashing
- **Email OTP Verification** — Accounts are locked until the user verifies their email via a 6-digit OTP sent through Gmail SMTP
- **Game Logging** — Log games with a status (e.g. Playing, Completed, Dropped) and a personal rating
- **Game Reviews** — Write and save review text for any logged game
- **Game Search** — Search for games by title
- **Trending Games** — Browse trending/popular titles on the dashboard
- **Game Details** — Dedicated detail pages per game
- **Movie Search & Details** — Browse and view movie content
- **User Profile** — View all games logged by the authenticated user
- **Static Pages** — About, Contact, Backers, Roadmap, Terms of Service, Privacy Policy

---

## Project Structure

```
Social Media Clone/
├── backend/                          # Spring Boot REST API
│   └── src/main/java/com/gamelog/backend/
│       ├── config/                   # CORS and Security configuration
│       ├── controllers/              # REST controllers (Users, Game Logs)
│       ├── dtos/                     # Request DTOs
│       ├── models/                   # JPA entities (User, Game, UserGameLog)
│       ├── repositories/             # Spring Data JPA repositories
│       └── services/                 # Business logic (OTP / Email verification)
│
└── gamelog-frontend/                 # React + Vite frontend
    └── src/
        ├── components/               # Navbar, Footer, GameSearch, TrendingGames
        ├── pages/                    # Dashboard, Login, Register, Profile, GameDetails, MovieSearch, etc.
        └── services/                 # Axios API client
```

---

## API Endpoints

### Users — `/api/users`
| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new user (sends OTP email) |
| POST | `/verify` | Verify email with OTP code |
| POST | `/login` | Login with username and password |

### Game Logs — `/api/logs`
| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Log a game for a user |
| GET | `/user/{userId}` | Get all game logs for a specific user |

---

## Getting Started

### Prerequisites

- Java 17+
- Maven
- MySQL
- Node.js 18+
- A Gmail account with an [App Password](https://support.google.com/accounts/answer/185833) enabled

---

### Backend Setup

1. Create a MySQL database:
   ```sql
   CREATE DATABASE gamelog_db;
   ```

2. Update `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/gamelog_db?allowPublicKeyRetrieval=true&useSSL=false
   spring.datasource.username=YOUR_MYSQL_USERNAME
   spring.datasource.password=YOUR_MYSQL_PASSWORD

   spring.mail.username=YOUR_GMAIL_ADDRESS
   spring.mail.password=YOUR_GOOGLE_APP_PASSWORD
   ```

3. Run the backend:
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```
   The API will be available at `http://localhost:8080`.

---

### Frontend Setup

1. Install dependencies:
   ```bash
   cd gamelog-frontend
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

---

## Environment Notes

- The frontend Axios client points to `http://localhost:8080/api` by default (configured in `src/services/api.js`).
- CORS is configured on the backend to allow requests from `http://localhost:5173`.
- Hibernate is set to `ddl-auto=update`, so tables are created/updated automatically on startup.
- Never commit real credentials to version control. Use environment variables or a secrets manager for production deployments.
