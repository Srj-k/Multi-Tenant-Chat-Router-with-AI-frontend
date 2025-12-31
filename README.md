## Overview

Frontend for the Multi-Tenant Chat Routing System.
Provides Admin and Agent dashboards to manage conversations, routing, and real-time chat.

## Tech Stack

- React + TypeScript
- Tailwind CSS
- Axios
- React Router

## Features

- Mock authentication (email-based login)
- Admin dashboard
  - View conversations
  - View team members
- Agent chat interface
  - Chat-style message UI
  - Conversation navigation
  - Status Updation
- Token-based API integration

## Routes

| Route             | Description                |
| ----------------- | -------------------------- |
| `/`               | Mock Message (client side) |
| `/login`          | Mock login page            |
| `/admin`          | Admin dashboard            |
| `/admin/chat/:id` | Chat conversation page     |
| `/agent`          | Agent dashboard            |
| `/agent/chat/:id` | Chat conversation page     |

## Environment Variables

Create a `.env` file:

```env
VITE_API_URL=http://localhost:4000
```

## Setup

```bash
npm install
npm run dev
```

---

## Authentication

- This project uses mock authentication.
- Users log in by selecting a predefined email.
- The backend returns a JWT which is stored in localStorage and attached to all API requests via Axios interceptors.

## Assumptions

- Real time is done using refreshed api calls not using socket
- UI focuses on functionality over design polish
- Conversation names are set default to "New Customer message"
- Only static data on Admin stats (Conversation numbers)
