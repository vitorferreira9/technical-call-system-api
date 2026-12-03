# Technical Call System — Backend API

REST API for managing technical support tickets, with role-based authentication.

> This is the **API**. The web dashboard lives in [frontend-technical-call-system](https://github.com/vitorferreira9/frontend-technical-call-system).
> **🔗 Live demo: [technical-call-system.vercel.app](https://technical-call-system.vercel.app)**

## 🚀 Tech stack

- **Express.js** — web framework for Node.js
- **TypeScript** — static typing
- **JWT** — token-based authentication
- **bcryptjs** — password hashing
- **Supabase** — PostgreSQL database
- **Swagger** — API documentation
- **CORS** — cross-origin resource sharing middleware

## 📁 Project structure

```
src/
├── config/          # Configuration (Supabase, Swagger)
├── controllers/     # Route controllers
├── middlewares/     # Authentication and authorization middlewares
├── routes/          # Route definitions
├── scripts/         # Utility scripts
├── app.ts           # Express setup
└── index.ts         # Application entry point
```

## 🔐 Authentication

### User roles
- **Admin** — the single system administrator
- **Requester** — users who open tickets

### Flow
1. Log in with email and password → receive a JWT
2. Send the token in the `Authorization: Bearer {token}` header
3. The admin has full access to the system
4. Requesters can open and follow up on their tickets

## ⚙️ Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env` and fill it in:

```env
# Server
PORT=3000
NODE_ENV=development
CORS_ORIGIN=*

# JWT
JWT_SECRET=your-long-random-secret
JWT_EXPIRES_IN=24h

# Supabase
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Run in development mode
```bash
npm run dev
```

## 📋 Scripts

- `npm run dev` — runs in development mode with hot reload
- `npm run build` — compiles TypeScript to JavaScript
- `npm run start` — runs the compiled build
- `npm run clean` — removes the `dist` folder

## 🛣️ API endpoints

### **Authentication**
- `POST /api/auth/login` — log in with email and password
- `GET /api/auth/me` — authenticated user's data

### **Users** (admin only)
- `GET /api/users` — list all users
- `GET /api/users/:id` — get a user by ID
- `POST /api/users` — create a user (requesters only)
- `PUT /api/users/:id` — update a user
- `DELETE /api/users/:id` — delete a user

### **Tickets** (`chamados`)
- `GET /api/chamados` — list tickets **(admin only)**
- `GET /api/chamados/:id` — get a ticket by ID **(admin only)**
- `POST /api/chamados` — create a ticket **(requesters and admin)**
- `PUT /api/chamados/:id/status` — update a ticket's status **(admin only)**
- `DELETE /api/chamados/:id` — delete a ticket **(admin only)**

### **Settings** (admin only)
- `GET /api/config/setores` — list available departments
- `GET /api/config/categorias` — list ticket categories
- `GET /api/config/prioridades` — list priorities
- `GET /api/config/status` — list ticket statuses
- `GET /api/config` — get all settings

### **System**
- `GET /api/test` — test route with detailed information
- `GET /api/ok` — simple health check
- `GET /` — general API information

## 📚 Documentation

Interactive Swagger docs are available at:
```
http://localhost:3000/api-docs
```

## 🎯 Workflow

### **Requesters**
1. Receive credentials from the administrator
2. Log in to the API
3. **Create technical tickets** (the only action allowed)
4. Cannot see other users' tickets

### **Administrator**
1. Log in with the credentials created in Supabase
2. Create new requester users
3. View all tickets
4. Change ticket status:
   - **Open** → **In progress** → **Done**
   - Or mark as **Overdue**
5. Add solutions to completed tickets

## 🔧 Highlights

- ✅ **Single admin** — only one administrator in the system
- ✅ **No assignment** — the admin resolves tickets directly
- ✅ **Simple status flow** — linear ticket lifecycle
- ✅ **JWT authentication** — secure tokens with expiration
- ✅ **Hashed passwords** — bcrypt with salt
- ✅ **Swagger docs** — fully documented API
- ✅ **TypeScript** — static typing for safety
- ✅ **Path mapping** — clean imports with aliases

## 🧪 Testing the API

Use the `api-examples.http` file, which has practical examples for every route, or import it into Postman/Insomnia.

### Login example
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","senha":"your-password"}'
```

## 🛡️ Security

- Passwords hashed with bcrypt (10 salt rounds)
- JWTs with configurable expiration
- Authentication middleware on protected routes
- User role validation
- Admins cannot be created through the API

---

**Built with ❤️ using Node.js, TypeScript and Supabase**
