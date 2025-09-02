# Gaming Tournament Backend

![Status](https://img.shields.io/badge/status-in%20development-yellow)

Backend for a micro-SaaS tournament management platform, featuring **Discord OAuth2 login** and JWT authentication.  
Built with **Node.js, Express, Sequelize, and PostgreSQL**.

---

## 🚀 Features

- Discord OAuth2 login
- JWT authentication (no sessions required)
- Basic user CRUD (Sequelize)
- Database connection health check

---

## 📦 Technologies

- Node.js
- Express
- PostgreSQL
- Sequelize
- Passport.js (Discord OAuth2)
- JSON Web Tokens (JWT)
- dotenv
- cors

---

## 🔧 Installation

1. Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/gaming-tournament-backend.git
cd gaming-tournament-backend
```
2. Install dependencies:
```bash
npm install
or
pnpm install
```
3. Create a ```.env``` file with your environment variables:
```env
PORT=5000
DB_NAME=your_db_name
DB_USER=your_db_user
DB_PASS=your_db_password
DB_HOST=localhost
DISCORD_CLIENT_ID=your_discord_client_id
DISCORD_CLIENT_SECRET=your_discord_client_secret
JWT_SECRET=a_strong_secret_key
```
4. Create the PostgreSQL database.

---

## ⚡ Usage

1. Start the server
```bash
pnpm run dev
```
2. Open your browser and login with Discord:
```bash
http://localhost:5000/auth/discord
```
3. Health check endpoint to verify server:
```bash
GET http://localhost:5000/health
```

---

## 🔒 Security
- JWT used for protecting routes.

---

## 🛠 Project Structure
```bash
/src
  /config
    db.js
    passport.js
  /models
    user.model.js
  /routes
    auth.js
app.js
```

---

## 💡 Notes
- ```sequelize.sync({ force: true })``` drops and recreates tables — only for development.
- For production, use migrations or remove ```force: true.```

## 🤝 Contributing
We welcome contributions, improvements, or bug reports!

1. Fork the repository
2. Create a new branch for your feature or fix:
```bash
git checkout -b feature/your-feature-name
```
3. Make your changes
4. Commit your changes with clear messages:
```bash
git commit -m "Add feature X"
```
5. Push to your branch:
```bash
git push origin feature/your-feature-name
```
6. Open a **Pull Request** on the main repository.

Notes for contributors:

- Make sure .env or other sensitive files are not included.
- Keep database and authentication changes compatible with OAuth2 and JWT flow.
- Use descriptive commit messages and follow existing code style.