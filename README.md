# To-Do App

A backend project for a personal To-Do application built with **Node.js**, **Express**, and **MongoDB**. The goal is to let users create accounts and manage their own tasks securely.

> **Project status:** In development. The Express server and database connection have been set up. User authentication and task-management features are being developed.

## Tech Stack

- **Node.js** — JavaScript runtime
- **Express 5** — Backend web framework
- **MongoDB** — Database
- **Mongoose** — MongoDB object modelling
- **bcryptjs** — Password hashing
- **jsonwebtoken (JWT)** — Token-based authentication
- **dotenv** — Environment variable management
- **cookie-parser** — Cookie parsing

## Planned Features

- [ ] User registration
- [ ] User login and logout
- [ ] Password hashing
- [ ] JWT-based authentication
- [ ] Create a task
- [ ] Get all tasks belonging to the authenticated user
- [ ] Get a single task
- [ ] Update a task
- [ ] Delete a task
- [ ] Mark a task as completed
- [ ] Validate request data and handle errors

Features will be marked complete as they are implemented and tested.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (included with Node.js)
- [MongoDB](https://www.mongodb.com/) — local installation or MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Aniket628143/to-do-app.git
cd to-do-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root. Add the variables required by your database and authentication configuration.

Example:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
```

Use the exact variable names expected by the application code. Never commit your real `.env` file, database credentials, or JWT secret to GitHub.

### 4. Start the server

The current `server.js` starts the application on port `3000`.

```bash
node server.js
```

If you add a development script using Nodemon to `package.json`, you can start the server with:

```bash
npm run dev
```

## Project Structure

The repository is being organized as the application grows. The current entry point is `server.js`, and application code is kept under `src/`.

```text
to-do-app/
├── src/
│   ├── app.js
│   └── db/
│       └── db.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

Additional folders and files for models, routes, middleware, controllers, and tests can be added as those features are implemented.

## API Endpoints

The following endpoints are the planned API design. They may not all be implemented yet.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in a user |
| POST | `/api/auth/logout` | Log out a user |
| GET | `/api/todos` | Get the authenticated user's tasks |
| POST | `/api/todos` | Create a task |
| GET | `/api/todos/:id` | Get one task |
| PUT | `/api/todos/:id` | Update a task |
| DELETE | `/api/todos/:id` | Delete a task |

All task operations should be restricted to the authenticated user. The server should identify the task owner from the verified authentication context rather than trusting a user ID sent by the client.

## Git Branch Workflow

This project uses feature branches to keep development organized.

Example branch names:

```text
main
feature/user-registration
feature/user-login
feature/user-logout
feature/create-todos
feature/manage-todos
```

Recommended workflow for each feature:

```bash
# Start from the latest main branch
git switch main
git pull origin main

# Create a feature branch
git switch -c feature/your-feature-name

# Stage and commit your changes
git add .
git commit -m "feat: describe your feature"

# Push the branch to GitHub
git push -u origin feature/your-feature-name
```

Then open a Pull Request on GitHub, review the changes, and merge the branch into `main` when it is ready.

## Security Notes

- Store passwords as secure hashes; never store plain-text passwords.
- Keep secrets and database credentials in environment variables.
- Validate and sanitize incoming request data.
- Verify JWTs on protected routes.
- Ensure users can access and modify only their own tasks.
- Do not commit `.env` files or other secrets.

## Contributing

This is a learning project. Suggestions, bug reports, and improvements are welcome through GitHub Issues and Pull Requests.

1. Create an issue describing the change or bug.
2. Create a feature branch.
3. Make and test your changes.
4. Open a Pull Request with a clear description.

## License

No license has been specified yet. Unless a license is added, the repository's code is not explicitly granted open-source reuse permissions.
