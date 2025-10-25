const timeOnService = require('../services/timeOnService');
const jiraService = require('../services/jiraService');

class DashboardController {
  async getOverview(req, res) {
    try {
      const [timeOnHours, jiraIssues, timeOnEmployees, timeOnProjects] = await Promise.all([
        timeOnService.getHoursLastWeek(),
        jiraService.getIssuesLastWeek(),
        timeOnService.getEmployees(),
        timeOnService.getProjects()
      ]);

      const response = {
        timestamp: new Date().toISOString(),
        timeOn: {
          hours: timeOnHours,
          employees: timeOnEmployees,
          projects: timeOnProjects
        },
        jira: {
          issues: jiraIssues
        }
      };

      res.json(response);
    } catch (error) {
      console.error('Dashboard Error:', error);
      res.status(500).json({
        success: false,
        error: 'Fout bij ophalen dashboard gegevens',
        details: error.message
      });
    }
  }

  async getTimeOnHours(req, res) {
    try {
      const result = await timeOnService.getHoursLastWeek();
      res.json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getJiraIssues(req, res) {
    try {
      const result = await jiraService.getIssuesLastWeek();
      res.json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getJiraWorklogs(req, res) {
    try {
      const result = await jiraService.getWorklogsLastWeek();
      res.json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async healthCheck(req, res) {
    res.json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      service: 'Boostix Hours Dashboard API'
    });
  }

  async testTimeOn(req, res) {
    try {
      const result = await timeOnService.testConnection();
      res.json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getConfig(req, res) {
    const config = require('../config/config');
    res.json({
      timeOn: {
        apiUrl: config.timeOn.apiUrl,
        hasApiKey: !!config.timeOn.apiKey,
        apiKeyLength: config.timeOn.apiKey?.length || 0,
        hasCompanyId: !!config.timeOn.companyId
      },
      jira: {
        hasHost: !!config.jira.host,
        hasEmail: !!config.jira.email,
        hasToken: !!config.jira.apiToken,
        hasProjectKey: !!config.jira.projectKey
      }
    });
  }
}

module.exports = new DashboardController();
