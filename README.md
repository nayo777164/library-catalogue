# Library Catalogue (React + JSON Server)

Run the app locally:

1. Install dependencies

```bash
npm install
```

2. Start client + mock API

```bash
npm start
```

This will start the JSON Server on port `5000` and the Vite dev server for the React app. Open http://localhost:5173 (or the address Vite shows).

Notes:

- Auth is mocked: JWT is a base64 payload generated in the client.
- Use the seeded admin: `admin@lib.local` / `adminpass`.
- The JSON Server `db.json` stores books, users and borrowRecords.
