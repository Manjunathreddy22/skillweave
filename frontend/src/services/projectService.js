import apiClient, { USE_MOCK_API, mockDelay } from './apiClient';
import { INITIAL_PROJECTS } from '../data/mockData';

const PROJECTS_KEY = 'skillweave_projects_v1';

function readStoredProjects() {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors and fall back to seed data
  }
  return [...INITIAL_PROJECTS];
}

function writeStoredProjects(projects) {
  try {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  } catch {
    // ignore quota errors
  }
  return projects;
}

/**
 * Shared Project Service (Student + Client + Landing Page)
 * Uses localStorage in mock mode so projects posted/edited/deleted by a Client
 * immediately reflect in the Student Dashboard & Landing Page.
 * Ready to connect to Spring Boot endpoints:
 *   GET    /api/projects
 *   GET    /api/projects/:id
 *   POST   /api/projects
 *   PUT    /api/projects/:id
 *   DELETE /api/projects/:id
 *   POST   /api/projects/:id/apply
 */
export const projectService = {
  getStoredProjectsSync() {
    return readStoredProjects();
  },

  async listProjects(params = {}) {
    if (!USE_MOCK_API) {
      const { data } = await apiClient.get('/projects', { params });
      return data;
    }
    await mockDelay(220);
    return readStoredProjects();
  },

  async getProjectById(projectId) {
    if (!USE_MOCK_API) {
      const { data } = await apiClient.get(`/projects/${projectId}`);
      return data;
    }
    await mockDelay(160);
    const found = readStoredProjects().find((p) => p.id === projectId);
    if (!found) throw new Error('Project not found');
    return found;
  },

  async createProject(payload) {
    if (!USE_MOCK_API) {
      const { data } = await apiClient.post('/projects', payload);
      return data;
    }
    await mockDelay(280);
    const projects = readStoredProjects();
    const newProject = {
      id: `prj-${Date.now()}`,
      applicantsCount: 0,
      postedAt: new Date().toISOString(),
      status: 'Open',
      featured: true,
      clientVerified: true,
      deliverables: [
        'Initial architecture & UI milestone walkthrough',
        'Core feature implementation and clean documentation',
        'Final QA review and project handoff',
      ],
      ...payload,
    };
    writeStoredProjects([newProject, ...projects]);
    return newProject;
  },

  async updateProject(projectId, patch) {
    if (!USE_MOCK_API) {
      const { data } = await apiClient.put(`/projects/${projectId}`, patch);
      return data;
    }
    await mockDelay(220);
    const projects = readStoredProjects();
    let updated = null;
    const next = projects.map((proj) => {
      if (proj.id !== projectId) return proj;
      updated = { ...proj, ...patch };
      return updated;
    });
    if (!updated) throw new Error('Project not found');
    writeStoredProjects(next);
    return updated;
  },

  async deleteProject(projectId) {
    if (!USE_MOCK_API) {
      await apiClient.delete(`/projects/${projectId}`);
      return { deletedId: projectId };
    }
    await mockDelay(220);
    const projects = readStoredProjects();
    const next = projects.filter((proj) => proj.id !== projectId);
    writeStoredProjects(next);
    return { deletedId: projectId };
  },

  async submitApplication(projectId, payload) {
    if (!USE_MOCK_API) {
      const { data } = await apiClient.post(`/projects/${projectId}/apply`, payload);
      return data;
    }
    await mockDelay(320);
    const projects = readStoredProjects();
    const nextProjects = projects.map((proj) =>
      proj.id === projectId
        ? { ...proj, applicantsCount: (proj.applicantsCount || 0) + 1 }
        : proj
    );
    writeStoredProjects(nextProjects);

    return {
      id: `app-${Date.now()}`,
      projectId,
      appliedAt: new Date().toISOString(),
      status: 'Pending',
      ...payload,
    };
  },
};
