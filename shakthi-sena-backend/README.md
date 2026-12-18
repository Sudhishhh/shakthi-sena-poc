# Shakthi Sena — Backend (Spring Boot + PostgreSQL + MongoDB)

This is the production backend for **Shakthi Sena**, an interactive cybersecurity and scam-awareness LMS.

## Architecture

* **Framework:** Spring Boot 3.4 (Java 17/21)
* **Relational Database (PostgreSQL 17):** Identity & Access, Personalization, Organizations, Courses, Quizzes, Gamification (XP & Badges), and Communities.
* **Database Migrations (Flyway):** Automated schema creation and seed data execution on boot (`db/migration/V1` and `V2`).
* **Document Database (MongoDB 7):** Forum discussions, AI assistant chat history, and Scam Watch reports.
* **Orchestration (Docker Compose):** Runs PostgreSQL and MongoDB locally with zero manual database installation.

---

## How to Run on Your PC (Step-by-Step)

### Prerequisites
1. **Docker Desktop** installed and running on your PC.
2. **Java 17 or 21** installed on your PC (e.g. from [adoptium.net](https://adoptium.net/)).

---

### Step 1: Start the Databases with Docker Desktop

1. Make sure the **Docker Desktop** application is open and running on your computer.
2. Open your terminal / command prompt in the `shakthi-sena-backend` directory.
3. Run:
   ```bash
   docker compose up -d
   ```
   * What this does: Docker automatically downloads and starts PostgreSQL on port `5432` and MongoDB on port `27017` in the background.

To verify the databases are running, run:
```bash
docker compose ps
```

---

### Step 2: Start the Spring Boot Backend

In the same directory, run:

* **On Mac / Linux:**
  ```bash
  ./mvnw spring-boot:run
  ```
* **On Windows (PowerShell / Command Prompt):**
  ```cmd
  mvnw.cmd spring-boot:run
  ```

### What happens automatically when Spring Boot starts:
1. It connects to the PostgreSQL container running in Docker.
2. **Flyway** automatically runs `V1__initial_schema.sql` to create all 20 tables from your ERD.
3. **Flyway** runs `V2__seed_initial_data.sql` to seed the real-world scam scenario courses, quizzes, and communities.
4. It connects to the MongoDB container running in Docker.
5. The backend starts listening on port `8080`.

---

### Step 3: Test that it works

Open your web browser and go to:
* **Health Check:** `http://localhost:8080/actuator/health` (should show `{"status":"UP"}`)
* **App Info:** `http://localhost:8080/actuator/info`

---

### How to Stop the Databases

When you are done developing for the day, shut down the Docker containers:
```bash
docker compose down
```
*(Your data will be safely saved in Docker volumes so it won't be lost when you turn it off).*
