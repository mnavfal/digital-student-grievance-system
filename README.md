# Digital Student Grievance Redressal System

A full-stack web application designed to simplify student grievance management through role-based access, complaint tracking, and an AI-assisted chatbot.

## Overview

The Digital Student Grievance Redressal System provides a centralized platform for students to submit complaints, track their progress, and receive updates. Officers can manage assigned grievances, while administrators oversee the overall complaint management process.

An AI-assisted chatbot is integrated to provide students with an additional interface for assistance with common grievance-related queries.

## Key Features

### Grievance Management
- Student complaint submission with image attachments.
- Anonymous complaint submission.
- Automatic officer assignment based on complaint tags.
- Complaint status tracking with timelines.
- Feedback and resolution management.
- Email notifications.

### Role-Based Access
- Student dashboard.
- Officer dashboard.
- Admin dashboard.
- Authentication and protected access.

### AI Chatbot
- Floating chatbot interface for student assistance.
- Backend API integration for chatbot conversations.
- Google Gemini API integration (currently under testing).
- Keyword-based predefined responses.
- Fallback responses when AI-generated responses are unavailable.

### Administration
- Analytics dashboard with charts.
- Complaint tag management.
- Complaint assignment and status management.

## Application Screenshots

### Welcome Page
![Welcome Page](screenshots/01-welcome-page.png)

### Student Dashboard
![Student Dashboard](screenshots/02-student-dashboard.png)

### Officer Dashboard
![Officer Dashboard](screenshots/03-officer-dashboard.png)

### Admin Dashboard
![Admin Dashboard](screenshots/04-admin-dashboard.png)

### AI Chatbot
![AI Chatbot](screenshots/05-ai-chatbot.png)

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| AI Integration | Google Gemini API |
| Data Visualization | Recharts |
| HTTP Requests | Axios |
| Development Tools | Git, GitHub, VS Code |

## Project Structure

```text
Digital-Student-Grievance-System/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── App.jsx
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/mnavfal/digital-student-grievance-system.git
cd digital-student-grievance-system
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `backend/.env.example` as a reference.

Configure the required environment variables:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/grievance_system
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_app_password
```

Use your own credentials. Never commit your `.env` file or expose API keys and passwords.

Start MongoDB and run the backend:

```bash
npm run dev
```

### 3. Configure the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your terminal.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/complaints/my-complaints` | Retrieve student complaints |
| POST | `/api/complaints` | Submit a complaint |
| PUT | `/api/complaints/:id/status` | Update complaint status |
| GET | `/api/complaints/analytics` | Retrieve analytics |
| POST | `/api/chatbot` | Send a message to the chatbot |

*Note: These are representative API operations. Refer to the backend route files for the complete API implementation.*

## My Contributions

Contributed to extending and improving the Digital Student Grievance Redressal System through frontend enhancements and AI chatbot integration.

- **UI/UX Enhancement:** Worked on improving the user interface and overall usability of the application.
- **Frontend Development:** Worked with React.js to integrate and refine application components.
- **Chatbot Integration:** Designed and integrated a floating AI-assisted chatbot interface.
- **Backend Development:** Developed the chatbot API endpoint using Node.js and Express.js.
- **AI Integration:** Implemented Google Gemini API communication using Axios.
- **Response Handling:** Developed keyword-based responses and fallback mechanisms for common student queries.
- **Application Integration:** Connected the chatbot frontend with the existing backend services.

## Project Status

- Core grievance management functionality is available.
- Role-based dashboards and complaint management features are implemented.
- Chatbot interface and predefined fallback responses are available.
- Google Gemini API integration is currently under testing.

## Future Improvements

- Resolve and verify Google Gemini API integration.
- Improve chatbot conversation context handling.
- **AI-Assisted Grievance Creation:** Enable students to submit complaints directly through the chatbot by describing their issues in natural language. The chatbot will collect the required details, confirm the information, and automatically create a grievance ticket.
- Explore Retrieval-Augmented Generation (RAG) to provide responses based on grievance guidelines and institutional knowledge.
- Implement automated testing.
- Improve application performance and error handling.

## Acknowledgements

This project builds upon the original collaborative grievance management application:

[Original Repository – iMufix/grievance_system_uni](https://github.com/iMufix/grievance_system_uni)

Credit to the original contributors for the foundation of this application.

---

**Project:** Digital Student Grievance Redressal System

**Repository:** [mnavfal/digital-student-grievance-system](https://github.com/mnavfal/digital-student-grievance-system)