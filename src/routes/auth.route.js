const express = require('express');
const passport = require('passport');
const jwt = require('../utils/jwt');
const router = express.Router();

// Login with Discord
router.get('/discord', passport.authenticate('discord'));

// Discord callback 
router.get('/discord/callback',
  passport.authenticate('discord', { session: false, failureRedirect: '/' }),
  (req, res) => {
    const user = req.user;

    // Generate JWT (in the future in utils/jwt.js)
    const token = jwt.generateToken(user);

    // Redirect to frontend with token in query param
    res.redirect(`http://localhost:3000/dashboard?token=${token}`);
  }
);

module.exports = router;
