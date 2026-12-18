# Sweety – Blood Glucose Tracker

Sweety is a full-stack web application designed to help individuals with diabetes record, manage, and monitor their daily blood glucose readings.

The application aims to provide a simple interface for managing glucose readings and viewing statistical reports over different periods.

## Tech Stack

- **Frontend:** React.js (Vite)
- **Backend:** Node.js + Express.js
- **Database:** PostgreSQL (Neon)
- **Authentication:** bcrypt password hashing

## Planned Features

- User registration and login.
- Add, view, edit, and delete blood glucose readings.
- Record readings across four daily time slots:
  - Morning (fasting)
  - After breakfast
  - After lunch
  - After dinner
- Input validation and reading limits.
- Daily and monthly statistical reports.
- Highest, lowest, average, and total reading calculations.


## What I have done till now
- I have designed Home Page where the user lands when they clicked the link to the website. Only front-end part is done.
- I have added many folders under client and seperated css files (client/src/styles) & jsx files(client/src/pages) and put everything in appropriate folder.
- I have added navbar and footer and put inside client/src/component/layout.
- I have added signup and login pages and their combined css.
- Also I modified my App.jsx to create an Account layout which defines the layout of a page using Outlet to share Navbar and Footer across the pages. 
- Also I added React Route for both signup and Login through App.jsx.
- I have created the Front-end for Dashboard(User Interface) .
- For User Interface I have created Responsive Sidebar
- I have updated App.jsx as I have added User Layout and AccountLayout is renamed as AuthLayout
- I have changed Some Routes in both Signup and Login.
- I have initialised app.js and server.js inside server.
- I have added environments and saved in .env file
- Established a connection to Neon PostgreSQL using the pg package through config/db.js.
- Created the users table in neon PostgreSQL
- Created userModel.js for  user related database operations.
- Configured Express sessions with PostgreSQL-backed session storage using connect-pg-simple.
- I have implemented signup and login functionality from the backend with bcrypt password hashing as per the given problem.
- Added Authentication routes for signup,login and logout.
- Tested the flow using Postman.
- Integrated React Signup and Login forms with the Express authentication APIs.
- Implemented frontend form validation and error handling
- Connected the frontend to the backend using Fetch API 
- Enabled session restoration
- Integrated Logout functionality with server-side session destruction.
- Implemented automatic redirection based on authentication status.
- Implemented backend APIs to add, view, edit and delete glucose readings.
- Created a table for storing readings at Postgresql
- Added backend validation for glucose values, dates and time slots
- Designed in a way that one reading per time slot and a maximum of four readings per day
- Integrated frontend CRUD operations with backend APIs.
- Created a dedicated Readings page to manage glucose records and updated sidebar
- Implemented Backend for Reports  to generate glucose reports.
- Added daily, month-to-date and previous-month report calculations
- Calculated highest, lowest, average and total number of readings.
- Added individual reading details with time slots in the daily report and date-range handling based on the selected report date.
- Ensured autherised person can only view their readings. 
- Created a dedicated Reports page.
- Integrated the frontend with the backend Reports API.
- Displayed daily, month-to-date and previous-month statistics.
- Displayed highest, lowest, average and total reading count.
- Integrated Reports into the protected application layout and sidebar.
- Redesigned the dashboard and decided to use as Getting started window
- removed front end pop ups of signup and login
- Implemented Pagination
- Implemented charts

---

