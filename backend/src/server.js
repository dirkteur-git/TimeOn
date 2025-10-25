const express = require('express');
const cors = require('cors');
const config = require('./config/config');
const apiRoutes = require('./routes/api');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Boostix Hours Dashboard API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      overview: '/api/dashboard/overview',
      timeOnHours: '/api/timeon/hours',
      jiraIssues: '/api/jira/issues',
      jiraWorklogs: '/api/jira/worklogs'
    }
  });
});

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════╗
  ║   Boostix Hours Dashboard API                 ║
  ║   Server draait op http://localhost:${PORT}    ║
  ╚═══════════════════════════════════════════════╝
  `);
});
