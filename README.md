# CollegeUAI API

FastAPI backend structured with separate layers for API routes, services, and database access.

This workspace also includes a separate Angular chat UI in the `frontend` folder.

## Quick Start

1. Create and activate a virtual environment.
2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Run the API:

```bash
uvicorn app.main:app --reload
```

4. Open docs at `http://127.0.0.1:8000/docs`.

## Chat Endpoint

- `POST /api/v1/chat`
- Request body: `{ "message": "hello" }`
- Response body: `{ "reply": "API received: hello" }`

## Angular Frontend

1. Move into the frontend app:

```bash
cd frontend
```

2. Install frontend dependencies:

```bash
npm install
```

3. Run the Angular dev server:

```bash
npm start
```

4. Open the UI at `http://localhost:4200`.

Keep the FastAPI server running on `http://127.0.0.1:8000` while using the chat UI.

## Project Structure

- `app/api` - Route layer
- `app/services` - Business/service layer
- `app/crud` - Data access operations
- `app/db` - Database engine/session/base
- `app/models` - SQLAlchemy models
- `app/schemas` - Pydantic DTOs
- `app/dependencies` - Shared dependencies
- `tests` - Test suite
- `frontend` - Angular chat client

## Operational Features

- Centralized logging configuration with configurable log level
- Request logging middleware with latency and `X-Request-ID`
- Global exception handlers for HTTP, validation, and unexpected errors
