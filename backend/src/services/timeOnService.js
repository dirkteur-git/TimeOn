const axios = require('axios');
const config = require('../config/config');
const { startOfWeek, endOfWeek, format } = require('date-fns');

class TimeOnService {
  constructor() {
    this.apiUrl = config.timeOn.apiUrl;
    this.apiKey = config.timeOn.apiKey;
    this.companyId = config.timeOn.companyId;
    this.accessToken = null;
    this.tokenExpiry = null;
  }

  async getAccessToken() {
    // Check if we have a valid token
    if (this.accessToken && this.tokenExpiry && Date.now() < this.tokenExpiry) {
      return this.accessToken;
    }

    try {
      // Get new access token
      const response = await axios.post(`${this.apiUrl}/token`, null, {
        params: {
          grant_type: 'apitoken',
          token: this.apiKey
        }
      });

      this.accessToken = response.data.access_token;
      // Token expires in 14400 seconds (4 hours), refresh 5 minutes before
      this.tokenExpiry = Date.now() + (response.data.expires_in - 300) * 1000;

      return this.accessToken;
    } catch (error) {
      console.error('TimeOn Token Error:', error.message);
      throw new Error('Kon geen toegangstoken verkrijgen van TimeOn API');
    }
  }

  async getHeaders() {
    const token = await this.getAccessToken();
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  }

  async getHoursLastWeek() {
    try {
      const lastWeekStart = startOfWeek(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), { weekStartsOn: 1 });
      const lastWeekEnd = endOfWeek(lastWeekStart, { weekStartsOn: 1 });

      const startDate = format(lastWeekStart, 'yyyy-MM-dd');
      const endDate = format(lastWeekEnd, 'yyyy-MM-dd');

      const response = await axios.get(`${this.apiUrl}/api/v1/hours`, {
        headers: await this.getHeaders(),
        params: {
          company_id: this.companyId,
          start_date: startDate,
          end_date: endDate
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
      console.error('TimeOn API Error:', error.message);
      return {
        success: false,
        error: error.message,
        details: error.response?.data || null
      };
    }
  }

  async getEmployees() {
    try {
      const response = await axios.get(`${this.apiUrl}/api/v1/employees`, {
        headers: await this.getHeaders(),
        params: {
          company_id: this.companyId
        }
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('TimeOn API Error:', error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }

  async getProjects() {
    try {
      const response = await axios.get(`${this.apiUrl}/api/v1/projects`, {
        headers: await this.getHeaders(),
        params: {
          company_id: this.companyId
        }
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('TimeOn API Error:', error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }

  async testConnection() {
    try {
      const token = await this.getAccessToken();
      return {
        success: true,
        message: 'Verbinding met TimeOn API succesvol',
        tokenReceived: !!token,
        apiUrl: this.apiUrl
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        apiUrl: this.apiUrl
      };
    }
  }
}

module.exports = new TimeOnService();
