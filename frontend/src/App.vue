<template>
  <div class="dashboard">
    <header class="header">
      <h1>Boostix Uren Dashboard</h1>
      <p>Overzicht van uren in TimeOn en activiteiten in Jira</p>
    </header>

    <div class="content">
      <div v-if="loading" class="loading">
        Gegevens laden
      </div>

      <div v-else-if="error" class="error">
        <strong>Fout:</strong> {{ error }}
      </div>

      <div v-else>
        <div v-if="data.timeOn?.hours?.period" class="period-info">
          Periode: {{ formatDate(data.timeOn.hours.period.start) }} - {{ formatDate(data.timeOn.hours.period.end) }}
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <h3>TimeOn Uren</h3>
            <div class="value">{{ getTotalHours() }}</div>
            <div class="label">totaal uren</div>
          </div>

          <div class="stat-card">
            <h3>Jira Issues</h3>
            <div class="value">{{ getJiraIssuesCount() }}</div>
            <div class="label">bijgewerkt</div>
          </div>

          <div class="stat-card">
            <h3>Medewerkers</h3>
            <div class="value">{{ getEmployeesCount() }}</div>
            <div class="label">actief</div>
          </div>

          <div class="stat-card">
            <h3>Projecten</h3>
            <div class="value">{{ getProjectsCount() }}</div>
            <div class="label">actief</div>
          </div>
        </div>

        <div class="section" v-if="data.timeOn?.hours?.data">
          <h2>TimeOn Uren Details</h2>
          <div v-if="Array.isArray(data.timeOn.hours.data) && data.timeOn.hours.data.length > 0">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Datum</th>
                  <th>Medewerker</th>
                  <th>Project</th>
                  <th>Uren</th>
                  <th>Omschrijving</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(hour, index) in data.timeOn.hours.data.slice(0, 10)" :key="index">
                  <td>{{ formatDate(hour.date) }}</td>
                  <td>{{ hour.employee_name || 'Onbekend' }}</td>
                  <td>{{ hour.project_name || 'Onbekend' }}</td>
                  <td>{{ hour.hours || 0 }}</td>
                  <td>{{ hour.description || '-' }}</td>
                </tr>
              </tbody>
            </table>
            <p v-if="data.timeOn.hours.data.length > 10" style="margin-top: 10px; color: #718096;">
              Toont eerste 10 van {{ data.timeOn.hours.data.length }} items
            </p>
          </div>
          <div v-else>
            <p style="color: #718096;">Geen uren gevonden voor de geselecteerde periode</p>
          </div>
        </div>

        <div class="section" v-if="data.jira?.issues?.data">
          <h2>Jira Issues</h2>
          <div v-if="data.jira.issues.data.issues && data.jira.issues.data.issues.length > 0">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Key</th>
                  <th>Samenvatting</th>
                  <th>Status</th>
                  <th>Toegewezen aan</th>
                  <th>Bijgewerkt</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="issue in data.jira.issues.data.issues.slice(0, 10)" :key="issue.id">
                  <td><strong>{{ issue.key }}</strong></td>
                  <td>{{ issue.fields.summary }}</td>
                  <td>{{ issue.fields.status.name }}</td>
                  <td>{{ issue.fields.assignee?.displayName || 'Niet toegewezen' }}</td>
                  <td>{{ formatDateTime(issue.fields.updated) }}</td>
                </tr>
              </tbody>
            </table>
            <p v-if="data.jira.issues.data.issues.length > 10" style="margin-top: 10px; color: #718096;">
              Toont eerste 10 van {{ data.jira.issues.data.issues.length }} issues
            </p>
          </div>
          <div v-else>
            <p style="color: #718096;">Geen issues gevonden voor de geselecteerde periode</p>
          </div>
        </div>

        <button @click="loadData" class="refresh-button">
          Ververs gegevens
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { dashboardApi } from './services/api.js';

export default {
  name: 'App',
  setup() {
    const data = ref({});
    const loading = ref(true);
    const error = ref(null);

    const loadData = async () => {
      loading.value = true;
      error.value = null;

      try {
        const response = await dashboardApi.getOverview();
        data.value = response;
      } catch (err) {
        error.value = err.response?.data?.error || err.message || 'Er is een fout opgetreden bij het laden van de gegevens';
        console.error('Error loading data:', err);
      } finally {
        loading.value = false;
      }
    };

    const getTotalHours = () => {
      if (!data.value.timeOn?.hours?.data || !Array.isArray(data.value.timeOn.hours.data)) {
        return 0;
      }
      return data.value.timeOn.hours.data.reduce((sum, item) => sum + (parseFloat(item.hours) || 0), 0).toFixed(1);
    };

    const getJiraIssuesCount = () => {
      return data.value.jira?.issues?.data?.issues?.length || 0;
    };

    const getEmployeesCount = () => {
      if (!data.value.timeOn?.employees?.data || !Array.isArray(data.value.timeOn.employees.data)) {
        return 0;
      }
      return data.value.timeOn.employees.data.length;
    };

    const getProjectsCount = () => {
      if (!data.value.timeOn?.projects?.data || !Array.isArray(data.value.timeOn.projects.data)) {
        return 0;
      }
      return data.value.timeOn.projects.data.length;
    };

    const formatDate = (dateString) => {
      if (!dateString) return '-';
      const date = new Date(dateString);
      return date.toLocaleDateString('nl-NL');
    };

    const formatDateTime = (dateString) => {
      if (!dateString) return '-';
      const date = new Date(dateString);
      return date.toLocaleString('nl-NL');
    };

    onMounted(() => {
      loadData();
    });

    return {
      data,
      loading,
      error,
      loadData,
      getTotalHours,
      getJiraIssuesCount,
      getEmployeesCount,
      getProjectsCount,
      formatDate,
      formatDateTime
    };
  }
};
</script>
