const { Pool } = require('pg');

const requiredDatabaseConfig = ['DB_USER', 'DB_PASSWORD', 'DB_NAME'];
const missingDatabaseConfig = requiredDatabaseConfig.filter((key) => !process.env[key]);

if (missingDatabaseConfig.length > 0) {
  throw new Error(`Missing required database configuration: ${missingDatabaseConfig.join(', ')}`);
}

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

module.exports = pool;
