# FanVoyage - Sports Event Booking Platform

FanVoyage is a full-stack platform for booking sports events and finding nearby hotels, featuring live match updates.

## Features
- **Live Match Dashboard**: Real-time scores and stats for ongoing cricket, football, and tennis matches.
- **Event Catalog**: Browse upcoming major sports events globally.
- **Ticket Booking**: Seamless seat selection and booking confirmation.
- **Hotel Integration**: Automatically find top-rated hotels near the event venue.
- **My Bookings**: Manage all your previous and upcoming reservations.

## Tech Stack
- **Frontend**: HTML5, CSS3 (Tailwind), Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: SQLite (Development) / MySQL (Production ready)

## Project Structure
```
/
├── client/          # Frontend assets
│   ├── index.html
│   ├── style.css
│   └── script.js
├── server/          # Backend logic
│   ├── routes/
│   ├── controllers/
│   └── db.ts        # Database connection
├── server.ts        # Express entry point
├── schema.sql       # MySQL database schema
└── database.sqlite  # Dev database file
```

## How to Run in VS Code

1. **Prerequisites**:
   - Install [Node.js](https://nodejs.org/) (v18 or higher recommended).
   - Install [VS Code](https://code.visualstudio.com/).

2. **Setup**:
   - Open the project folder in VS Code.
   - Open a new terminal (Ctrl + `).
   - Run `npm install` to install dependencies.

3. **Database Setup (SQLite)**:
   - The project is pre-configured with SQLite for an immediate "out-of-the-box" experience.
   - The database file `database.sqlite` will be automatically generated and seeded on the first run.

4. **Running the App**:
   - Run `npm run dev` to start both the Express server and the Vite frontend.
   - Open your browser and navigate to `http://localhost:3000`.

5. **Moving to MySQL (Production)**:
   - Update `server/db.ts` to use `mysql2` instead of `sqlite3`.
   - Update the database configuration in your `.env` file using the variables in `.env.example`.
   - Import `schema.sql` into your MySQL server.

## Professional Notes
This project demonstrates several key full-stack concepts:
- **RESTful API Design**: Clean separation of concerns between routes and controllers.
- **Asynchronous JS**: Efficient data fetching and UI updates without page reloads.
- **Database Relations**: Proper handling of foreign key relationships between Users, Events, and Bookings.
- **Responsive Design**: Mobile-friendly interface built with modern CSS techniques.
