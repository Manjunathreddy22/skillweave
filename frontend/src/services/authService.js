import apiClient, { USE_MOCK_API, mockDelay } from './apiClient';
import { DEMO_USERS } from '../data/mockData';

const STORAGE_USER_KEY = 'skillweave_user';
const STORAGE_TOKEN_KEY = 'skillweave_token';

function buildInitials(name = 'User') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export const authService = {
  getStoredUser() {
    try {
      const raw = localStorage.getItem(STORAGE_USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  async login({ email, password, role = 'STUDENT' }) {
    if (!USE_MOCK_API) {
      const { data } = await apiClient.post('/auth/login', { email, password, role });
      localStorage.setItem(STORAGE_TOKEN_KEY, data.token);
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(data.user));
      return data;
    }

    await mockDelay(420);
    if (!email || !password) {
      throw new Error('Please enter both your email address and password.');
    }

    const template = DEMO_USERS[role] || DEMO_USERS.STUDENT;
    const isDemoEmail = email.toLowerCase() === template.email.toLowerCase();
    const derivedName = isDemoEmail
      ? template.fullName
      : email
          .split('@')[0]
          .replace(/[._-]/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());

    const user = {
      ...template,
      fullName: derivedName,
      email: email.trim().toLowerCase(),
      role,
      avatarInitials: isDemoEmail ? template.avatarInitials : buildInitials(derivedName),
    };

    const token = `mock-jwt-${role.toLowerCase()}-${Date.now()}`;
    localStorage.setItem(STORAGE_TOKEN_KEY, token);
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
    return { user, token };
  },

  async register({ fullName, email, password, role = 'STUDENT', organization = '' }) {
    if (!USE_MOCK_API) {
      const { data } = await apiClient.post('/auth/register', {
        fullName,
        email,
        password,
        role,
        organization,
      });
      localStorage.setItem(STORAGE_TOKEN_KEY, data.token);
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(data.user));
      return data;
    }

    await mockDelay(480);
    if (!fullName?.trim() || !email?.trim() || !password) {
      throw new Error('Please complete all required registration fields.');
    }

    const user = {
      id: `usr-${Date.now()}`,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      role,
      organization: organization.trim(),
      avatarInitials: buildInitials(fullName),
    };

    const token = `mock-jwt-${role.toLowerCase()}-${Date.now()}`;
    localStorage.setItem(STORAGE_TOKEN_KEY, token);
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
    return { user, token };
  },

  logout() {
    localStorage.removeItem(STORAGE_TOKEN_KEY);
    localStorage.removeItem(STORAGE_USER_KEY);
  },
};
