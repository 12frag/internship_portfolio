# Utkarsh Bhati Portfolio - Full Stack Project

Premium responsive portfolio with Node.js, Express.js, MongoDB-ready backend, REST APIs, contact validation, email integration support, and profile photo upload option.

## Features

- Fully responsive mobile-first UI
- Backend-driven profile, projects and skills API
- Profile photo upload option
- Projects included:
  - CNN Based Deepfake Video and Image Identification using GAN
  - Image Identification using GAN
  - Spam Email Detection in ML
  - Tik Tok Toe Game
  - Gaming Website
  - Stopwatch App
  - ATM Machine System
  - Weather App
  - Student Grade Calculator
  - Student Recommendation System
  - Personal Portfolio Website
  - Task Planner App
- Contact form with backend validation
- MongoDB contact save support
- Nodemailer email integration support
- Secure `.env` configuration
- MVC / layered backend architecture
- Demo mode works even without MongoDB connection

## Run Backend

```bash
cd backend
npm install
npm run dev
```

API test:

```text
http://localhost:5000/api/portfolio
```

## Run Frontend

Open `frontend/index.html` with VS Code Live Server.

## Photo Upload

On the hero profile card, click **Change Photo**. It previews instantly and saves in browser localStorage. If backend is running, it also uploads to `backend/uploads` through:

```text
POST /api/upload/profile-photo
```

## MongoDB Setup

Copy `backend/.env.example` to `backend/.env` and add your real MongoDB Atlas URI.

## Contact Email Setup

Add Gmail app password in `.env`:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
RECEIVER_EMAIL=your-email@gmail.com
```

