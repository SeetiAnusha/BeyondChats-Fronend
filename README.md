# BeyondChats Article Enhancer - Frontend

This is the frontend client for the BeyondChats Article Enhancer system. It provides a modern, responsive user interface for managing, scraping, and enhancing articles using AI.

## 🚀 Tech Stack

- **Framework:** [React](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Routing:** React Router

## 🛠️ Setup & Installation

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Make sure you have a `.env` file (copy from `.env.example` if needed) to point to your backend:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

## 🏃‍♂️ Running the App

Start the development server:
```bash
npm run dev
```
The application will usually be available at `http://localhost:5173`.

## 📱 Features

- **Home Page:** View recent original and enhanced articles.
- **Enhancement Queue:** Select articles to process with AI.
- **Comparison View:** Side-by-side comparison of original vs. enhanced content.
- **Dashboard:** Analytics and system status.

## 📁 Project Structure

- `src/components`: Reusable UI components.
- `src/pages`: Main application pages (Home, Dashboard, etc.).
- `src/services`: API integration functions.
