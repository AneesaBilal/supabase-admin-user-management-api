# Supabase Admin User Management API

A simple Express.js REST API that uses the Supabase Service Role Key to securely fetch all authenticated users from Supabase Authentication.

---

## Features

- Express.js REST API
- Supabase Admin Authentication
- Fetch all registered users
- Environment variables with dotenv
- Clean and scalable project structure
- ES Module support

---

## Technologies Used

- Node.js
- Express.js
- Supabase JavaScript SDK
- dotenv
- Nodemon

---

## Project Structure

```
supabase-admin-user-management-api/
│
├── config/
│   └── supabase.js
│
├── controllers/
│   └── admin.controller.js
│
├── middleware/
│   └── auth.middleware.js
│
├── routes/
│   └── admin.routes.js
│
├── utils/
│   └── response.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

---

## Installation

Clone the repository and install dependencies.

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root.

```env
SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
PORT=3000
```

---

## Run the Project

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server will start at:

```
http://localhost:3000
```

---

## API Endpoint

### Get All Users

**Method**

```
GET
```

**Endpoint**

```
/admin/users
```

### Successful Response

```json
{
  "success": true,
  "totalUsers": 2,
  "users": [
    {
      "id": "...",
      "email": "user@example.com"
    }
  ]
}
```

---

## Testing

You can test the API using:

- Postman
- Thunder Client
- Insomnia
- Web Browser

Example URL:

```
http://localhost:3000/admin/users
```

---

## Important Note

This project uses the **Supabase Service Role Key**, which provides administrative access to your Supabase project.

**Never expose the Service Role Key in frontend applications or public repositories.**

---

## License

This project is created for educational purposes.

