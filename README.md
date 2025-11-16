# Backend (Node.js / Express)

## Setup
1. Install Node.js (14+).
2. Copy `.env.example` to `.env` and set values (MONGODB_URI, JWT_SECRET, SMTP_* if using email).
3. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
4. Run (development):
   ```bash
   npm run dev
   ```

## Endpoints (high-level)
- POST /api/auth/register  {name,email,password}
- POST /api/auth/login     {email,password}
- POST /api/contacts/import (multipart/form-data file) -> import contacts
- GET  /api/contacts       -> list contacts
- PUT  /api/contacts/:id/status {status}
- POST /api/calls/manual   -> create manual call log
- POST /api/calls/auto     -> start auto-call batch (batchSize)
- GET  /api/calls?contactId=xxx -> list call logs for contact
- POST /api/email/bulk     -> send bulk email to contactIds
- GET  /api/dashboard      -> summary numbers
