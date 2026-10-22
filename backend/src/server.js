const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const rateLimit = require('express-rate-limit');
const pool = require('./db');
const {runCpp} = require('./codeRunner');

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);
const rateLimitWindowMs = Number(process.env.RATE_LIMIT_WINDOW_MS || 60_000);
const rateLimitMaxRequests = Number(process.env.RATE_LIMIT_MAX_REQUESTS || 60);

app.use(cors());
app.use(express.json());

app.use(
  '/api',
  rateLimit({
    windowMs: rateLimitWindowMs,
    limit: rateLimitMaxRequests,
    standardHeaders: true,
    legacyHeaders: false,
    message: { status: 'error', message: 'Too many requests' },
  }),
);

app.get('/api/health', async (req, res) => {
  try {
    const dbCheck = await pool.query('SELECT NOW() AS now');
    return res.status(200).json({
      status: 'ok',
      database: 'connected',
      timestamp: dbCheck.rows[0].now,
    });
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      database: 'disconnected',
      message: error.message,
    });
  }
});

app.post('/api/run', async (req, res) => {
  const source = req.body?.source;

  if (typeof source !== 'string') {
    return res.status(400).json({ status: 'error', message: 'Source must be a string' });
  }

  if (source.length >= 8192) {
    return res.status(400).json({ status: 'error', message: 'Source must be shorter than 8192 characters' });
  }

  try {
    const result = await runCpp(source);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ status: 'error', message: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
