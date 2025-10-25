require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,

  timeOn: {
    apiUrl: process.env.TIMEON_API_URL || 'https://api.timeon.nl',
    apiKey: process.env.TIMEON_API_KEY,
    companyId: process.env.TIMEON_COMPANY_ID
  },

  jira: {
    host: process.env.JIRA_HOST,
    email: process.env.JIRA_EMAIL,
    apiToken: process.env.JIRA_API_TOKEN,
    projectKey: process.env.JIRA_PROJECT_KEY
  }
};
