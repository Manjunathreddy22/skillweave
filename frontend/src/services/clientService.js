import apiClient, { USE_MOCK_API, mockDelay } from './apiClient';
import {
  INITIAL_CLIENT_PROFILE,
  INITIAL_CLIENT_APPLICANTS,
  INITIAL_CLIENT_ACTIVITY,
  CLIENT_HIRING_HISTORY,
  INITIAL_STUDENT_PROFILE,
  INITIAL_APPLICATIONS,
  INITIAL_ASSIGNED_PROJECTS,
} from '../data/mockData';

const CLIENT_PROFILE_KEY = 'skillweave_client_profile_v1';
const CLIENT_APPLICANTS_KEY = 'skillweave_client_applicants_v1';
const CLIENT_ACTIVITY_KEY = 'skillweave_client_activity_v1';

// Shared Phase 1 Student localStorage keys for two-way live sync
const STUDENT_PROFILE_KEY = 'skillweave_student_profile_v1';
const STUDENT_APPS_KEY = 'skillweave_student_apps_v1';
const STUDENT_ASSIGNED_KEY = 'skillweave_student_assigned_v1';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
  return value;
}

function buildInitials(name = 'Client') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

/**
 * Merges real applications created by the Student Dashboard into the Client's
 * applicant inbox so both roles share a live, connected workflow.
 */
function mergeStudentApplications(baseApplicants, ownedProjectIds) {
  const studentProfile = readJson(STUDENT_PROFILE_KEY, INITIAL_STUDENT_PROFILE);
  const studentApps = readJson(STUDENT_APPS_KEY, INITIAL_APPLICATIONS);
  const merged = [...baseApplicants];

  for (const app of studentApps) {
    if (!ownedProjectIds.has(app.projectId)) continue;
    const existingIdx = merged.findIndex(
      (a) =>
        a.id === app.id ||
        (a.projectId === app.projectId &&
          a.studentEmail?.toLowerCase() === studentProfile.email?.toLowerCase())
    );
    if (existingIdx !== -1) {
      // Keep the latest status if updated from either side
      merged[existingIdx] = {
        ...merged[existingIdx],
        skills: studentProfile.skills || merged[existingIdx].skills,
        portfolio: studentProfile.portfolio || merged[existingIdx].portfolio,
        bio: studentProfile.bio || merged[existingIdx].bio,
      };
    } else {
      merged.unshift({
        id: app.id,
        projectId: app.projectId,
        studentId: studentProfile.id || 'stu-101',
        studentName: studentProfile.fullName,
        studentInitials: studentProfile.avatarInitials || buildInitials(studentProfile.fullName),
        studentEmail: studentProfile.email,
        university: studentProfile.university,
        degree: `${studentProfile.degree} · ${studentProfile.graduationYear}`,
        rating: studentProfile.rating || 4.9,
        completedProjects: studentProfile.completedProjects || 7,
        hourlyRate: studentProfile.hourlyRate || 28,
        headline: studentProfile.headline,
        bio: studentProfile.bio,
        skills: studentProfile.skills || [],
        portfolio: studentProfile.portfolio || [],
        proposedBudget: app.proposedBudget,
        estimatedDays: app.estimatedDays,
        appliedAt: app.appliedAt,
        status: app.status || 'Pending',
        coverNote: app.coverNote,
        sourceStudentAppId: app.id,
      });
    }
  }
  return merged;
}

export const clientService = {
  async getDashboardBundle(ownedProjects = []) {
    if (!USE_MOCK_API) {
      const { data } = await apiClient.get('/client/dashboard');
      return data;
    }
    await mockDelay(240);
    const ownedIds = new Set(ownedProjects.map((p) => p.id));
    const storedApplicants = readJson(CLIENT_APPLICANTS_KEY, INITIAL_CLIENT_APPLICANTS);
    const mergedApplicants = mergeStudentApplications(storedApplicants, ownedIds);
    writeJson(CLIENT_APPLICANTS_KEY, mergedApplicants);

    return {
      profile: readJson(CLIENT_PROFILE_KEY, INITIAL_CLIENT_PROFILE),
      applicants: mergedApplicants,
      activity: readJson(CLIENT_ACTIVITY_KEY, INITIAL_CLIENT_ACTIVITY),
      hiringHistory: CLIENT_HIRING_HISTORY,
    };
  },

  saveProfileLocal(profile) {
    return writeJson(CLIENT_PROFILE_KEY, profile);
  },

  saveApplicantsLocal(applicants) {
    return writeJson(CLIENT_APPLICANTS_KEY, applicants);
  },

  appendActivityLocal(entry) {
    const current = readJson(CLIENT_ACTIVITY_KEY, INITIAL_CLIENT_ACTIVITY);
    const next = [
      {
        id: `act-${Date.now()}`,
        time: new Date().toISOString(),
        ...entry,
      },
      ...current,
    ].slice(0, 15);
    return writeJson(CLIENT_ACTIVITY_KEY, next);
  },

  /**
   * Syncs a Client's Accept / Shortlist / Reject decision back to the Student Dashboard.
   * When Accepted, automatically adds the project to Student's Active Projects if absent.
   */
  syncDecisionToStudent(applicant, project, nextStatus) {
    const studentProfile = readJson(STUDENT_PROFILE_KEY, INITIAL_STUDENT_PROFILE);
    const matchesStudent =
      applicant.studentId === studentProfile.id ||
      applicant.studentEmail?.toLowerCase() === studentProfile.email?.toLowerCase();

    if (!matchesStudent) return;

    const studentApps = readJson(STUDENT_APPS_KEY, INITIAL_APPLICATIONS);
    let updatedApp = false;
    const nextStudentApps = studentApps.map((a) => {
      if (a.id === applicant.sourceStudentAppId || a.projectId === applicant.projectId) {
        updatedApp = true;
        return { ...a, status: nextStatus };
      }
      return a;
    });

    if (updatedApp) {
      writeJson(STUDENT_APPS_KEY, nextStudentApps);
    }

    if (nextStatus === 'Accepted' && project) {
      const assigned = readJson(STUDENT_ASSIGNED_KEY, INITIAL_ASSIGNED_PROJECTS);
      const alreadyAssigned = assigned.some(
        (p) => p.sourceProjectId === project.id || p.title === project.title
      );
      if (!alreadyAssigned) {
        const total = Number(applicant.proposedBudget || project.budgetMax || 1000);
        const m1 = Math.round(total * 0.3);
        const m2 = Math.round(total * 0.4);
        const m3 = total - m1 - m2;

        const newAssigned = {
          id: `asg-${Date.now()}`,
          sourceProjectId: project.id,
          title: project.title,
          clientName: project.clientName,
          clientInitials: project.clientInitials || buildInitials(project.clientName),
          budget: total,
          deadline: project.deadline,
          status: 'In Progress',
          milestones: [
            {
              id: `ms-${Date.now()}-1`,
              title: 'Project kickoff & architecture setup',
              due: project.deadline,
              amount: m1,
              status: 'In Progress',
            },
            {
              id: `ms-${Date.now()}-2`,
              title: 'Core build & milestone review',
              due: project.deadline,
              amount: m2,
              status: 'Not Started',
            },
            {
              id: `ms-${Date.now()}-3`,
              title: 'QA testing, polish & final handoff',
              due: project.deadline,
              amount: m3,
              status: 'Not Started',
            },
          ],
        };
        writeJson(STUDENT_ASSIGNED_KEY, [newAssigned, ...assigned]);
      }
    }
  },
};
