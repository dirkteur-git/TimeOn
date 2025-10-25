const axios = require('axios');
const config = require('../config/config');
const { startOfWeek, endOfWeek, format } = require('date-fns');

class JiraService {
  constructor() {
    this.host = config.jira.host;
    this.email = config.jira.email;
    this.apiToken = config.jira.apiToken;
    this.projectKey = config.jira.projectKey;
  }

  getAuthHeader() {
    const auth = Buffer.from(`${this.email}:${this.apiToken}`).toString('base64');
    return {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/json'
    };
  }

  async getIssuesLastWeek() {
    try {
      const lastWeekStart = startOfWeek(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), { weekStartsOn: 1 });
      const lastWeekEnd = endOfWeek(lastWeekStart, { weekStartsOn: 1 });

      const startDate = format(lastWeekStart, 'yyyy-MM-dd');
      const endDate = format(lastWeekEnd, 'yyyy-MM-dd');

      const jql = `project = ${this.projectKey} AND updated >= "${startDate}" AND updated <= "${endDate}" ORDER BY updated DESC`;

      const response = await axios.get(`${this.host}/rest/api/3/search`, {
        headers: this.getAuthHeader(),
        params: {
          jql: jql,
          maxResults: 100,
          fields: 'summary,status,assignee,created,updated,timetracking,worklog'
        }
      });

      return {
        success: true,
        data: response.data,
        period: {
          start: startDate,
          end: endDate
        }
      };
    } catch (error) {
      console.error('Jira API Error:', error.message);
      return {
        success: false,
        error: error.message,
        details: error.response?.data || null
      };
    }
  }

  async getWorklogsLastWeek() {
    try {
      const lastWeekStart = startOfWeek(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), { weekStartsOn: 1 });
      const since = lastWeekStart.getTime();

      const response = await axios.get(`${this.host}/rest/api/3/worklog/updated`, {
        headers: this.getAuthHeader(),
        params: {
          since: since
        }
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Jira API Error:', error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }

  async getProjectInfo() {
    try {
      const response = await axios.get(`${this.host}/rest/api/3/project/${this.projectKey}`, {
        headers: this.getAuthHeader()
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Jira API Error:', error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = new JiraService();
