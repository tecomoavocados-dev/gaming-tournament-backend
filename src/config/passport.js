const passport = require('passport');
const DiscordStrategy = require('passport-discord').Strategy;
const User = require('../models/user.model');

passport.use(new DiscordStrategy({
  clientID: process.env.DISCORD_CLIENT_ID,
  clientSecret: process.env.DISCORD_CLIENT_SECRET,
  callbackURL: '/auth/discord/callback',
  scope: ['identify', 'email']
}, async (accessToken, refreshToken, profile, done) => {
  try {
    let user = await User.findOne({ where: { socialId: profile.id } });

    if (!user) {
      user = await User.create({
        username: profile.username,
        email: profile.email,
        socialId: profile.id,
        password: null, // No usamos contraseña
        avatar: profile.avatar ? `https://cdn.discordapp.com/avatars/${profile.id}/${profile.avatar}.png` : null
      });
    }

    done(null, user);
  } catch (err) {
    done(err, null);
  }
}));
