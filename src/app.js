const express = require('express');
const cors = require('cors');
const passport = require('passport');
require('dotenv').config();
require('./config/passport');
const sequelize = require('./config/db');
const authRoutes = require('./routes/auth.route');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

// Test Route
app.get('/health', async (req, res) => {
    res.status(200).json({ message: 'Server and DB are working!' });
});

// Authentication Routes
app.use('/auth', authRoutes);

// Sync DB and start server
sequelize.sync({ force: true }) // force: true ONLY for development
  .then(() => {
    console.log('Database synced (force: true)');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => console.error('DB sync error:', err));
