const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

router.get('/health', dashboardController.healthCheck);
router.get('/config', dashboardController.getConfig);

router.get('/dashboard/overview', dashboardController.getOverview);

router.get('/timeon/test', dashboardController.testTimeOn);
router.get('/timeon/hours', dashboardController.getTimeOnHours);

router.get('/jira/issues', dashboardController.getJiraIssues);
router.get('/jira/worklogs', dashboardController.getJiraWorklogs);

module.exports = router;
