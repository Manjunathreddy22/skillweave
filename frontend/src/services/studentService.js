import apiClient, { USE_MOCK_API, mockDelay } from './apiClient';
import {
  INITIAL_STUDENT_PROFILE,
  INITIAL_APPLICATIONS,
  INITIAL_ASSIGNED_PROJECTS,
  EARNINGS_HISTORY,
} from '../data/mockData';

const PROFILE_KEY = 'skillweave_student_profile_v1';
const APPS_KEY = 'skillweave_student_apps_v1';
const ASSIGNED_KEY = 'skillweave_student_assigned_v1';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export const studentService = {
  async getDashboardBundle() {
    if (!USE_MOCK_API) {
      const { data } = await apiClient.get('/student/dashboard');
      return data;
    }
    await mockDelay(300);
    return {
      profile: readJson(PROFILE_KEY, INITIAL_STUDENT_PROFILE),
      applications: readJson(APPS_KEY, INITIAL_APPLICATIONS),
      assignedProjects: readJson(ASSIGNED_KEY, INITIAL_ASSIGNED_PROJECTS),
      earningsHistory: EARNINGS_HISTORY,
    };
  },

  saveProfileLocal(profile) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    return profile;
  },

  saveApplicationsLocal(applications) {
    localStorage.setItem(APPS_KEY, JSON.stringify(applications));
    return applications;
  },

  saveAssignedProjectsLocal(assignedProjects) {
    localStorage.setItem(ASSIGNED_KEY, JSON.stringify(assignedProjects));
    return assignedProjects;
  },
};
