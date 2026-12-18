# Sweety – Blood Glucose Tracker

Sweety is a full-stack web application designed to help individuals with diabetes record, manage, and monitor their daily blood glucose readings.

The application aims to provide a simple interface for managing glucose readings and viewing statistical reports over different periods.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, React Router |
| Charts | Recharts |
| Backend | Node.js, Express.js |
| Database | PostgreSQL (Neon) |
| Database client | `pg` |
| Authentication | bcrypt password hashing, Express sessions |
| Session storage | PostgreSQL using `connect-pg-simple` |

---

## Features

### Authentication

- User registration and login.
- Passwords are hashed using bcrypt.
- Session-based authentication with PostgreSQL-backed session storage.
- Session restoration when the user revisits the application.
- Logout with server-side session destruction.
- Protected routes and automatic redirection based on authentication status.
- Each authenticated user can only access their own readings and reports.

### Glucose Readings

- Add, view, edit, and delete blood glucose readings.
- Record readings across four daily time slots:
  - Morning (fasting)
  - After breakfast
  - After lunch
  - After dinner
- Backend validation for glucose values, dates, and time slots.
- Glucose values must be whole numbers between 40 and 600 mg/dL.
- Reading dates cannot be in the future.
- Only one reading is allowed per time slot per day.
- A maximum of four readings is allowed per day.
- Readings are displayed with server-side pagination (20 records per page by default).

### Reports

- Daily report based on the selected date.
- Month-to-date report.
- Previous full-month report.
- Highest, lowest, average, and total reading calculations.
- Individual reading details with time slots in the daily report.
- Date-range handling based on the selected report date.

### Statistics

- A dedicated Statistics page.
- Monthly glucose summary with total readings, highest, lowest, and average values.
- Monthly line chart showing readings across the four time slots:
  - Morning (fasting)
  - After breakfast
  - After lunch
  - After dinner
- Month selection to review previous months.

### User Interface

- Home page with information about Sweety and its features.
- Signup and login pages.
- Protected user area with a responsive sidebar.
- Dashboard redesigned as a Getting Started window.
- Dedicated Readings, Reports, and Statistics pages.

---

## Project Structure

```text
sweety-glucose-tracker/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   ├── home/
│   │   │   └── layout/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   │   └── User/
│   │   ├── services/
│   │   └── styles/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── database/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── sessions/
│   ├── package.json
│   ├── app.js
│   └── server.js
│
└── README.md
```

---

## Installation

### Prerequisites

Install the following before setting up the project:

- **Node.js:** 20.19.0 or newer, or 22.12.0 or newer.
- **npm:** Installed with Node.js.
- **Neon account:** Used to create and manage the PostgreSQL database.
- **Git:** To clone the repository.

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd sweety-glucose-tracker
```

### 2. Install backend dependencies

Open a terminal in the project root and run:

```bash
cd server
npm install
```

### 3. Install frontend dependencies

Open another terminal, or return to the project root and run:

```bash
cd client
npm install
```

---

## Database Setup (Neon PostgreSQL)

Sweety uses PostgreSQL hosted on Neon. The backend connects to the database through the `pg` package.

### 1. Create a Neon database

1. Sign in to [Neon](https://neon.tech/).
2. Create a new project.
3. Create or select a PostgreSQL database.
4. Open the database connection details and copy the connection string.
5. Use the connection string in the backend environment configuration below. Keep the SSL setting provided by Neon (typically `sslmode=require`).

### 2. Create the database tables

Open the **SQL Editor** for your Neon database.

Run the following SQL files in this order:

1. `server/database/Userschema.sql` — creates the `users` table.
2. `server/database/readings-schema.sql` — creates the `readings` table and its constraints and index.

The `readings` table references the `users` table, so create the users table first.

The PostgreSQL session table is created automatically by `connect-pg-simple` when the server starts because `createTableIfMissing` is enabled in the session configuration. It does not need to be created manually.

---

## Running the Application

Start the backend and frontend in separate terminals.

### 1. Start the backend server

In the first terminal:

```bash
cd server
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

The server checks the PostgreSQL connection before listening for requests. A successful startup should display a message confirming the Neon PostgreSQL connection and the server port.

The backend health endpoint is:

```text
GET http://localhost:5000/api/health
```

### 2. Start the frontend client

In a second terminal:

```bash
cd client
npm run dev
```

Vite usually serves the frontend at:

```text
http://localhost:5173
```

Open that URL in your browser.

---

## Testing

The backend includes unit tests using Node.js's built-in test runner.

### Run the Tests

1. Open a terminal in the project root.
2. Navigate to the backend directory:

   ```bash
   cd server
   ```

3. Run the test suite:

   ```bash
   npm test
   ```

### Test Coverage

The tests cover the following areas:

- Valid and invalid glucose readings.
- Required reading fields.
- Reading date validation, including invalid and future dates.
- Valid and invalid time slots.
- Glucose values between 40 and 600 mg/dL.
- Rejection of decimal and empty glucose values.
- Minimum and maximum glucose value boundaries.
- Conversion of numeric strings into numbers.
- Reading ID validation, including PostgreSQL BIGINT limits.

### Test File Structure

```text
server/
└── tests/
    └── readingValidation.test.js
```

### Test Results

After running `npm test`, the terminal displays the individual test results, including the total number of tests passed and failed.

---

---

## Seeding Demo Data

Sweety includes a seed script to create a demo user and populate the database with sample glucose readings.

### 1. Configure the Environment

Make sure your `server/.env` file contains the correct Neon PostgreSQL connection string and other required environment variables.

### 2. Run the Seed Script

Open a terminal in the project root and execute:

```bash
cd server
npm run seed
```

The script will create the demo user if it does not already exist and add sample readings for the last 7 days (4 readings per day).

### 3. Demo Login Credentials

Use the following credentials to log in to the application:

| Field | Value |
|---|---|
| Email | `demo@sweety.test` |
| Password | `Sweety@12` |

### 4. Run the Application

After seeding the database, start the backend and frontend in separate terminals:

**Backend:**

```bash
cd server
npm run dev
```

**Frontend:**

```bash
cd client
npm run dev
```

Open `http://localhost:5173` and log in using the demo credentials.

### Notes

- The seed script uses bcrypt to hash the demo user's password.
- Sample glucose readings are fictional and intended only for demonstration.
- The script can be run multiple times without duplicating the same user/date/time-slot records.
- The script updates existing demo readings when run again.
- Do not use the demo credentials in a production environment.

---

## What I have done till now

The work is organized into phases. Each phase corresponds to its Git feature branch.

### Phase 01 — Home Page

**Branch:** `feat/home-page`

- I have designed Home Page where the user lands when they clicked the link to the website. Only front-end part is done.
- I have added many folders under client and separated CSS files (`client/src/styles`) and JSX files (`client/src/pages`) and put everything in the appropriate folder.
- I have added navbar and footer and put them inside `client/src/components/layout`.

### Phase 02 — Authentication Frontend

**Branch:** `feat/Auth-front-end`

- I have added signup and login pages and their combined CSS.
- Also I modified my `App.jsx` to create an Account layout which defines the layout of a page using `Outlet` to share Navbar and Footer across the pages.
- Also I added React Routes for both signup and Login through `App.jsx`.

### Phase 03 — User Interface Dashboard Frontend

**Branch:** `feat/userInterface-dashboard-frontend`

- I have created the Front-end for Dashboard (User Interface).
- For User Interface I have created Responsive Sidebar.
- I have updated `App.jsx` as I have added User Layout and AccountLayout is renamed as AuthLayout.
- I have changed some Routes in both Signup and Login.

### Phase 04 — Backend Setup

**Branch:** `feat/backend-setup`

- I have initialised `app.js` and `server.js` inside server.
- I have added environments and saved in `.env` file.
- Established a connection to Neon PostgreSQL using the `pg` package through `config/db.js`.
- Created the users table in Neon PostgreSQL.

### Phase 05 — Authentication Backend

**Branch:** `feat/auth-backend`

- Created `userModel.js` for user related database operations.
- Configured Express sessions with PostgreSQL-backed session storage using `connect-pg-simple`.
- I have implemented signup and login functionality from the backend with bcrypt password hashing as per the given problem.
- Added Authentication routes for signup, login and logout.
- Tested the flow using Postman.

### Phase 06 — Authentication Integration

**Branch:** `feat/auth-integration`

- Integrated React Signup and Login forms with the Express authentication APIs.
- Implemented frontend form validation and error handling.
- Connected the frontend to the backend using Fetch API.
- Enabled session restoration.
- Integrated Logout functionality with server-side session destruction.
- Implemented automatic redirection based on authentication status.

### Phase 07 — Readings CRUD Backend

**Branch:** `feat/readings-crud-backend`

- Implemented backend APIs to add, view, edit and delete glucose readings.
- Created a table for storing readings at PostgreSQL.
- Added backend validation for glucose values, dates and time slots.
- Designed in a way that one reading per time slot and a maximum of four readings per day.
- Ensured authorised person can only view their readings.

### Phase 08 — Readings Frontend

**Branch:** `feat/reading-frontend`

- Integrated frontend CRUD operations with backend APIs.
- Created a dedicated Readings page to manage glucose records and updated sidebar.

### Phase 09 — Reports Backend

**Branch:** `feat/report-backend`

- Implemented Backend for Reports to generate glucose reports.
- Added daily, month-to-date and previous-month report calculations.
- Calculated highest, lowest, average and total number of readings.
- Added individual reading details with time slots in the daily report and date-range handling based on the selected report date.

### Phase 10 — Reports Frontend

**Branch:** `feat/report-frontend`

- Created a dedicated Reports page.
- Integrated the frontend with the backend Reports API.
- Displayed daily, month-to-date and previous-month statistics.
- Displayed highest, lowest, average and total reading count.
- Integrated Reports into the protected application layout and sidebar.

### Phase 11 — Dashboard Redesign

**Branch:** `feat/dashboard`

- Redesigned the dashboard and decided to use as Getting started window.
- Removed front-end pop ups of signup and login.

### Phase 12 — Pagination Bonus

**Branch:** `feat/pagination-bonus`

- Implemented Pagination.

### Phase 13 — Statistics Charts

**Branch:** `feat/statistics-charts`

- Implemented charts.

---


## Notes

### If I get more time I will implement Doctor page

This page would have one more session and both user and doctor session will be handled separately.

There will be login page no sign page as doctors should be authorised (in a scenario the hypothetical company will be sending credentials to doctors). Each user would be assigned to doctor. So I have to add assigned doctor in user file (foreign key) and each user is assigned to **one** doctor while a doctor can oversee **many** users.

And in dashboard doctor can see patients assigned to him and check on them also post advice that will be going to the users system through message model and message database stores it.

### BullMQ and daily reminder log

Also integrated BullMQ library by Redis and set up a Redis database for this.

**Daily reminder log for users with fewer than 4 readings**, no user clicks a button to trigger it. Instead, the backend wakes up on a set schedule (for instance, every night at 9:00 PM), checks the database for everyone who hasn't finished logging their day, and records a reminder for them.

### Redis report caching

In Sweety app, I will implement report summaries such as daily, weekly, or custom-range averages, highs, and lows stay cached in Redis until the user adds, edits, or deletes an entry via `/api/readings`.

It will be stored in a way that a key identifies *who* the report belongs to and *what* range it covers, so one user's data doesn't collide with another's. The computed report serialized as a JSON string. An automatic expiry timer (typically a few minutes to an hour, depending on how fresh the data must stay) that acts as a safety net if an invalidation step is ever missed.

### Docker Compose

I assumed local PostgreSQL and Node.js setups are fine for running the app right now, so I skipped containerising it to finish core features first.

If I had more time, I would add a `docker-compose.yml` and a `Dockerfile` so the whole stack starts with one command.

Running `docker compose up --build` would read my `docker-compose.yml`, pull Postgres if it isn't cached locally, and build my app image using the Dockerfile inside server.

Compose would start db first. If the `pgdata` volume is empty, PostgreSQL would initialise the database and automatically run my `.sql` files mounted into the Docker entry point.

I would configure Compose to poll `pg_isready` until PostgreSQL accepts connections, and only then start app.

Then the App connects and serves. Running `docker compose down` would stop and remove the containers while keeping `pgdata` intact, while `docker compose down -v` would also delete the volume and reset the database to a clean slate.

---

