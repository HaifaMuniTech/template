require('dotenv').config();

const config = {
  development: {
    port: process.env.DEV_PORT || 5000,
    db: {
      host: process.env.DEV_DB_HOST || 'localhost',
      user: process.env.DEV_DB_USER || 'root',
      password: process.env.DEV_DB_PASSWORD || '28122001aG',
      database: process.env.DEV_DB_NAME || 'template',
      connectionLimit: 10,
    },
    jwt: {
      secret: process.env.DEV_JWT_SECRET || 'dev-secret-key-change-in-production',
      expiresIn: process.env.DEV_JWT_EXPIRES_IN || '24h',
    },
    bcrypt: {
      saltRounds: 12,
    },
    cors: {
      origin: process.env.DEV_CORS_ORIGIN || 'http://localhost:3000',
      credentials: true,
    },
  },
  production: {
    port: process.env.PORT || 5000,
    db: {
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      connectionLimit: 20,
    },
    jwt: {
      secret: process.env.JWT_SECRET,
      expiresIn: process.env.JWT_EXPIRES_IN || '1h',
    },
    bcrypt: {
      saltRounds: 12,
    },
    cors: {
      origin: process.env.CORS_ORIGIN,
      credentials: true,
    },
  },
};

const environment = process.env.NODE_ENV || 'development';

module.exports = config[environment];
