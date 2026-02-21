# Hospital Management System

A full-stack hospital management web app built with React, Node.js/Express, and MongoDB. Supports three user roles **Doctor**, **Patient**, and **Staff**, each with their own dashboard and set of operations.

## Features

### Doctor
- View profile, appointments, prescriptions, and received feedback
- Add a diagnosis to an existing appointment
- Generate a new prescription for a patient

### Patient
- View profile, appointments, prescriptions, and submitted feedback
- Schedule a new appointment with a doctor and staff member
- Pay off a prescription (sets payment to zero)
- Submit feedback with staff and hospital ratings

### Staff
- View profile, assigned appointments, and received feedback
- Update the admit period for an appointment
- Delete an appointment

### General
- Separate signup and login flows for all three roles
- Cross-role search functionality

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, TypeScript, Axios, React Router |
| Backend | Node.js, Express |
| Database | MongoDB (via Mongoose) |

## Database Collections

| Collection | Key Fields |
|------------|-----------|
| `doctor` | `doc_id`, `name`, `department`, `years_of_experience` |
| `patient` | `patient_id`, `name`, `age`, `gender` |
| `staff` | `staff_id`, `name`, `years_of_experience` |
| `appointment` | `appointment_id`, `patient_id`, `doctor_id`, `staff_id`, `date`, `diagnosis`, `admit_period` |
| `prescription` | `prescription_id`, `patient_id`, `doctor_id`, `medicine`, `payment` |
| `feedback` | `feedback_id`, `patient_id`, `doctor_id`, `staff_id`, `staff_rating`, `hospital_rating` |

## Project Structure

```
DB_final_Project/
├── client/               # React frontend (port 3000)
│   └── src/
│       └── components/
│           ├── doctor/   # Doctor dashboard pages
│           ├── patient/  # Patient dashboard pages
│           ├── staff/    # Staff dashboard pages
│           └── signup/   # Role-specific signup forms
└── server/               # Express backend (port 3001)
    ├── routes/           # Route handlers per role
    ├── schemas/          # Mongoose schemas
    └── server.js         # Entry point
```

## Setup

Create a `.env` file inside `server/`:

```
MONG_URI=your_mongodb_connection_string
PORT=3001
```

Both `node_modules` folders are already present, so no install step is needed.

## Running the App

Start the backend and frontend in two separate terminals:

```bash
# Terminal 1 — backend
cd server
npm start
```

```bash
# Terminal 2 — frontend
cd client
npm start
```

Then open **http://localhost:3000** in your browser.
