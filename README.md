# Issue Tracker

A simple Issue Tracker application with a Python FastAPI backend and an Angular frontend.

## Features

- View, search, filter, sort, and paginate issues
- Create new issues
- Update existing issues
- View detailed issue information

## Tech Stack

- **Backend**: Python 3.12, FastAPI, Pydantic
- **Frontend**: Angular 17, TypeScript

## Prerequisites

- Python 3.12+
- Node.js 18+
- npm

## Installation

1. Clone or download the project.

2. Set up the backend:
   ```
   cd backend
   python -m venv venv
   .\venv\Scripts\Activate.ps1  # On Windows PowerShell
   pip install -r requirements.txt
   ```

3. Set up the frontend:
   ```
   cd ../frontend/issue-tracker-frontend
   npm install
   ```

## Running the Application

1. Start the backend server:
   ```
   cd backend
   .\venv\Scripts\Activate.ps1
   uvicorn main:app --reload
   ```
   The backend will run on http://127.0.0.1:8000

2. Start the frontend server:
   ```
   cd ../frontend/issue-tracker-frontend
   npm start
   ```
   The frontend will run on http://localhost:4200 (or another port if 4200 is in use)

3. Open your browser and navigate to the frontend URL.

## API Endpoints

- `GET /health` - Health check
- `GET /issues` - Get issues with optional query parameters for search, filters, sorting, pagination
- `GET /issues/{id}` - Get a specific issue
- `POST /issues` - Create a new issue
- `PUT /issues/{id}` - Update an existing issue

## Usage

- Use the Issues List page to view and manage issues
- Apply filters, search, and sorting as needed
- Click on a row to view issue details
- Use the Create Issue button to add new issues
- Use the Edit button to update issues