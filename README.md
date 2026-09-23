# 🎯 QuizCraft — Full-Stack Interactive Tech Assessment Platform

[![Java 21](https://img.shields.io/badge/Java-21%20LTS-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)](https://www.oracle.com/java/)
[![Spring Boot 3](https://img.shields.io/badge/Spring%20Boot-3.3.5-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS%20v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![OpenAPI 3 / Swagger](https://img.shields.io/badge/OpenAPI-Swagger%203-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)](http://localhost:8085/swagger-ui.html)
[![Build Status](https://img.shields.io/badge/Build-Passing-brightgreen?style=for-the-badge)]()

> **Project Evolution**: Originally conceived as a basic terminal-based Java console script (`legacy-console/`), **QuizCraft** has been architected into a full-stack, enterprise-grade interactive web application with decoupled REST architecture, server-side anti-cheat scoring, live timers, and an extensible Question Bank management system.

---

## 🏛️ System Architecture

```mermaid
graph TD
    subgraph Client ["Frontend (React 19 + Vite + Tailwind CSS)"]
        UI[Interactive UI & Audio Synthesizer]
        QuizEngine[Quiz Engine: Quick Play / Categories / Timed Blitz]
        ReviewScreen[Detailed Score & Explanation Breakdown]
        AdminPanel[Question Bank Management CRUD]
        LeaderboardView[Live Global Leaderboard & Analytics]
    end

    subgraph Server ["Backend (Spring Boot 3 + Java 21)"]
        Controllers[REST Controllers: /api/quiz, /api/questions, /api/leaderboard]
        SwaggerDocs[OpenAPI 3 / Swagger UI]
        AntiCheat[Anti-Cheat DTO Layer (Omit Answers in Questions)]
        Services[QuestionService, QuizService, LeaderboardService]
        DataJPA[Spring Data JPA Repositories]
        GlobalHandler[@RestControllerAdvice Global Exception Handler]
    end

    subgraph Persistence ["Persistence Layer"]
        H2[(In-Memory H2 Database + Web Console)]
        Seeder[Database Seeder with 26+ Multi-Domain Questions]
    end

    Client -->|RESTful JSON Requests| Controllers
    Controllers --> AntiCheat
    AntiCheat --> Services
    Services --> DataJPA
    DataJPA --> Persistence
    Controllers --> SwaggerDocs
```

---

## 🌟 Key Features

### 1. 🛡️ Anti-Cheat REST Architecture
- Questions delivered to the client **never expose the correct answer** in network payloads (`QuestionResponse` DTO hides `answer`).
- Evaluation and grading (`S`, `A`, `B`, `C`, `F`) occur strictly on the server via `POST /api/quiz/submit`.
- Detailed technical explanations and correct choices are returned only after submission is finalized.

### 2. ⚡ High-Performance Interactive Frontend
- **3 Game Modes**:
  - **Quick Play**: 5-question rapid-fire assessment (upgraded from the original console app).
  - **Category Drill**: Focus on Data Structures, Java Core, Web APIs, Databases & SQL, or DevOps.
  - **Timed Blitz**: 15-second per-question ticker with audio alerts.
- **Synthesized Audio Engine**: Built with the native **Web Audio API** (no external audio files to buffer or fail).
- **Keyboard Shortcuts**: Select choices using keys `1`, `2`, `3`, `4` and proceed with `Enter`.
- **Celebration Effects**: Confetti bursts (`canvas-confetti`) on passing score.

### 3. 🛠️ Question Bank Manager (Admin CRUD)
- Real-time management interface to create, update, filter, search, and delete questions stored in the database.
- Modal forms with comprehensive validation and radio button answer mapping.

### 4. 🏆 Leaderboard & Analytics
- Live rankings sorted by highest score with completion time as the tie-breaker.
- Category filtering and performance metrics (average accuracy %, questions in bank).

### 5. 📑 Interactive OpenAPI 3 / Swagger Documentation
- Fully documented REST endpoints accessible at `http://localhost:8085/swagger-ui.html`.

---

## 💼 Resume Bullet Points (Copy & Paste for Your CV)

> **Full-Stack Software Engineer — QuizCraft Technical Assessment Platform**
> - *Architected a full-stack quiz and evaluation platform using **Java 21, Spring Boot 3, Spring Data JPA, and React 19 (Vite, Tailwind CSS)**, transforming a legacy console prototype into a production-grade web application.*
> - *Engineered a secure anti-cheat assessment engine with DTO abstraction, decoupling client payloads from answer keys to prevent client-side DevTools inspection.*
> - *Developed RESTful endpoints with validation (`jakarta.validation`), global exception handling (`@RestControllerAdvice`), and interactive **OpenAPI 3 / Swagger** documentation.*
> - *Implemented an administrative Question Bank CRUD manager, dynamic countdown timers, Web Audio API sound synthesis, and real-time leaderboard analytics with sub-second response times.*

---

## 📂 Project Structure

```
quiz-console-app/
├── backend/                               # Java 21 / Spring Boot 3 Backend
│   ├── mvnw & mvnw.cmd                    # Maven Wrapper
│   ├── pom.xml                            # Dependencies & plugins
│   └── src/
│       ├── main/java/com/quizapp/
│       │   ├── config/                    # CorsConfig, OpenApiConfig, DataSeeder
│       │   ├── controller/                # QuestionController, QuizController, LeaderboardController
│       │   ├── dto/                       # Anti-cheat DTOs & response schemas
│       │   ├── exception/                 # GlobalExceptionHandler & ErrorResponse
│       │   ├── model/                     # Question, QuizAttempt JPA Entities
│       │   ├── repository/                # QuestionRepository, QuizAttemptRepository
│       │   └── service/                   # Business logic & quiz scoring
│       └── test/java/com/quizapp/         # Unit and integration test suite
│
├── frontend/                              # React 19 + Vite Frontend
│   ├── src/
│   │   ├── components/                    # Navbar, HeroHome, QuizGame, QuizResult, QuestionBank, Leaderboard
│   │   ├── services/                      # API client with offline fallback resilience
│   │   ├── utils/                         # Web Audio API sound synthesizer
│   │   ├── App.jsx                        # Master application orchestrator
│   │   └── index.css                      # Tailwind CSS v4 design system
│   ├── package.json
│   └── vite.config.js                     # Tailwind plugin & backend proxy setup
│
└── legacy-console/                        # Original Console Application (Preserved for Showcase)
    ├── Main.java
    ├── Question.java
    └── QuestionService.java
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Java 21 LTS** or newer
- **Node.js 18+** & **npm**

### 1. Run Backend (Spring Boot 3)
```powershell
cd backend
./mvnw.cmd spring-boot:run
```
- Backend REST API: `http://localhost:8085`
- Swagger UI / OpenAPI Docs: `http://localhost:8085/swagger-ui.html`
- H2 In-Memory DB Console: `http://localhost:8085/h2-console` *(JDBC URL: `jdbc:h2:mem:quizdb`)*

### 2. Run Frontend (React + Vite)
```powershell
cd frontend
npm install
npm run dev
```
- Interactive Web App: `http://localhost:5173`

---

## 📡 REST API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/quiz/random?count=5&category=...` | Retrieves randomized questions *(answers omitted for anti-cheat)* |
| `POST` | `/api/quiz/submit` | Evaluates answers, calculates accuracy/grade, and records score |
| `GET` | `/api/quiz/categories` | Retrieves all available quiz categories |
| `GET` | `/api/questions` | Lists all questions in the bank *(supports category filter)* |
| `POST` | `/api/questions` | Adds a new question with options, answer, and explanation |
| `PUT` | `/api/questions/{id}` | Updates an existing question |
| `DELETE` | `/api/questions/{id}` | Deletes a question from the bank |
| `GET` | `/api/leaderboard` | Retrieves top 10 scores *(supports category filter)* |
| `GET` | `/api/leaderboard/stats` | Returns aggregate statistics (total questions, average accuracy) |

---

## 📜 Original Console Application

To run the original legacy console application for comparison:
```powershell
cd legacy-console
javac *.java
java Main
```

---

## 👨‍💻 Author

**Abhinav**
- GitHub: [@Abhinavvdon](https://github.com/Abhinavvdon)
- Repository: [quiz-console-app](https://github.com/Abhinavvdon/quiz-console-app)
