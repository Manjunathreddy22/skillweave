import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  LayoutDashboard,
  PlusCircle,
  FolderKanban,
  Users,
  Building2,
  Briefcase,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  FilePlus2,
  UserCheck,
  Activity,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import StatCard from '../components/dashboard/StatCard';
import ClientHiringChart from '../components/client/ClientHiringChart';
import ProjectForm from '../components/client/ProjectForm';
import ClientProjectsTab from '../components/client/ClientProjectsTab';
import ClientApplicationsTab from '../components/client/ClientApplicationsTab';
import ClientProfileTab from '../components/client/ClientProfileTab';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import MatchRing from '../components/common/MatchRing';
import Toast from '../components/common/Toast';
import { DashboardSkeleton } from '../components/common/Skeleton';
import { projectService } from '../services/projectService';
import { clientService } from '../services/clientService';
import { calculateSkillMatch } from '../utils/skillMatch';
import {
  formatBudgetRange,
  formatCurrency,
  formatRelativeTime,
  getStatusStyle,
} from '../utils/formatters';
import { useAuth } from '../context/AuthContext';

const CLIENT_NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'post', label: 'Post a Project', icon: PlusCircle },
  { id: 'projects', label: 'Manage Projects', icon: FolderKanban },
  { id: 'applicants', label: 'Student Applications', icon: Users },
  { id: 'profile', label: 'Client Profile', icon: Building2 },
];

const SEED_OWNED_IDS = new Set(['prj-201', 'prj-202']);

function buildInitials(name = 'Client') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

export default function ClientDashboard() {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  const [profile, setProfile] = useState(null);
  const [allProjects, setAllProjects] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [activity, setActivity] = useState([]);
  const [hiringHistory, setHiringHistory] = useState([]);

  const [applicantProjectFilter, setApplicantProjectFilter] = useState('all');
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3400);
  }, []);

  const ownsProject = useCallback((project, clientProf) => {
    if (!project || !clientProf) return false;
    return (
      project.clientId === clientProf.id ||
      project.clientName?.toLowerCase() === clientProf.companyName?.toLowerCase() ||
      SEED_OWNED_IDS.has(project.id)
    );
  }, []);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const projects = await projectService.listProjects();
        const provisionalProfile = user?.role === 'CLIENT'
          ? {
              id: user.id || 'cli-201',
              companyName: user.organization || user.company || 'LaunchGrid Ventures',
            }
          : { id: 'cli-201', companyName: 'LaunchGrid Ventures' };

        const ownedSeed = projects.filter(
          (p) =>
            p.clientId === provisionalProfile.id ||
            p.clientName?.toLowerCase() === provisionalProfile.companyName?.toLowerCase() ||
            SEED_OWNED_IDS.has(p.id)
        );

        const bundle = await clientService.getDashboardBundle(ownedSeed);
        if (!active) return;

        const mergedProfile =
          user?.role === 'CLIENT' && user?.fullName
            ? {
                ...bundle.profile,
                fullName: user.fullName,
                email: user.email || bundle.profile.email,
                companyName:
                  user.organization || user.company || bundle.profile.companyName,
                avatarInitials: user.avatarInitials || bundle.profile.avatarInitials,
              }
            : bundle.profile;

        setProfile(mergedProfile);
        setAllProjects(projects);
        setApplicants(bundle.applicants);
        setActivity(bundle.activity);
        setHiringHistory(bundle.hiringHistory);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [user]);

  const myProjects = useMemo(() => {
    if (!profile) return [];
    return allProjects.filter((p) => ownsProject(p, profile));
  }, [allProjects, profile, ownsProject]);

  const myProjectIds = useMemo(() => new Set(myProjects.map((p) => p.id)), [myProjects]);

  const myApplicants = useMemo(
    () => applicants.filter((a) => myProjectIds.has(a.projectId)),
    [applicants, myProjectIds]
  );

  const applicantCounts = useMemo(() => {
    const map = {};
    for (const a of myApplicants) {
      map[a.projectId] = (map[a.projectId] || 0) + 1;
    }
    return map;
  }, [myApplicants]);

  const stats = useMemo(() => {
    const totalProjects = myProjects.length;
    const activeProjects = myProjects.filter(
      (p) => p.status === 'Open' || p.status === 'In Progress'
    ).length;
    const completedProjects = myProjects.filter((p) => p.status === 'Completed').length;
    const totalApplicants = myApplicants.length;
    const pendingApplicants = myApplicants.filter((a) => a.status === 'Pending').length;
    return {
      totalProjects,
      activeProjects,
      completedProjects,
      totalApplicants,
      pendingApplicants,
    };
  }, [myProjects, myApplicants]);

  const topApplicants = useMemo(() => {
    const projMap = {};
    for (const p of myProjects) projMap[p.id] = p;
    return myApplicants
      .map((app) => {
        const proj = projMap[app.projectId];
        const match = proj
          ? calculateSkillMatch(app.skills || [], proj.requiredSkills || [])
          : { percentage: 0 };
        return { app, proj, match };
      })
      .sort((a, b) => b.match.percentage - a.match.percentage)
      .slice(0, 3);
  }, [myApplicants, myProjects]);

  const pushActivity = useCallback((type, text) => {
    const updated = clientService.appendActivityLocal({ type, text });
    setActivity(updated);
  }, []);

  // Handlers
  const handleCreateProject = async (payload) => {
    setCreating(true);
    try {
      const created = await projectService.createProject({
        ...payload,
        clientId: profile.id,
        clientName: profile.companyName,
        clientInitials: buildInitials(profile.companyName),
        clientVerified: Boolean(profile.verified),
      });
      setAllProjects((prev) => [created, ...prev]);
      pushActivity(
        'project',
        `Published "${created.title}" (${formatBudgetRange(created.budgetMin, created.budgetMax)})`
      );
      showToast('Project published! It is now visible to students.');
      setActiveTab('projects');
    } catch (err) {
      showToast(err.message || 'Could not publish project.', 'error');
    } finally {
      setCreating(false);
    }
  };

  const handleUpdateProject = async (projectId, patch) => {
    try {
      const updated = await projectService.updateProject(projectId, patch);
      setAllProjects((prev) => prev.map((p) => (p.id === projectId ? updated : p)));
      if (patch.status && Object.keys(patch).length === 1) {
        pushActivity('status', `Updated "${updated.title}" status to ${patch.status}`);
        showToast(`Project status updated to "${patch.status}".`);
      } else {
        pushActivity('project', `Edited project details for "${updated.title}"`);
        showToast('Project changes saved.');
      }
    } catch (err) {
      showToast(err.message || 'Could not update project.', 'error');
    }
  };

  const handleDeleteProject = async (projectId) => {
    const target = myProjects.find((p) => p.id === projectId);
    try {
      await projectService.deleteProject(projectId);
      setAllProjects((prev) => prev.filter((p) => p.id !== projectId));
      pushActivity('project', `Deleted project "${target?.title || 'Untitled'}"`);
      showToast('Project deleted.', 'info');
    } catch (err) {
      showToast(err.message || 'Could not delete project.', 'error');
    }
  };

  const handleApplicantDecision = (applicant, project, nextStatus) => {
    const nextApplicants = applicants.map((a) =>
      a.id === applicant.id ? { ...a, status: nextStatus } : a
    );
    setApplicants(nextApplicants);
    clientService.saveApplicantsLocal(nextApplicants);
    clientService.syncDecisionToStudent(applicant, project, nextStatus);

    if (nextStatus === 'Accepted' && project.status === 'Open') {
      handleUpdateProject(project.id, { status: 'In Progress' });
    }

    pushActivity(
      'application',
      `${nextStatus} ${applicant.studentName} for "${project.title}"`
    );

    const toastType =
      nextStatus === 'Accepted' ? 'success' : nextStatus === 'Rejected' ? 'info' : 'success';
    showToast(`${applicant.studentName} marked as ${nextStatus}.`, toastType);
  };

  const handleSaveProfile = (updatedProfile) => {
    const oldName = profile.companyName;
    setProfile(updatedProfile);
    clientService.saveProfileLocal(updatedProfile);

    // Keep owned projects branded with the updated company name
    if (updatedProfile.companyName !== oldName) {
      const initials = buildInitials(updatedProfile.companyName);
      myProjects.forEach((p) => {
        projectService.updateProject(p.id, {
          clientName: updatedProfile.companyName,
          clientInitials: initials,
        });
      });
      setAllProjects((prev) =>
        prev.map((p) =>
          myProjectIds.has(p.id)
            ? { ...p, clientName: updatedProfile.companyName, clientInitials: initials }
            : p
        )
      );
    }

    if (user?.role === 'CLIENT') {
      updateUser({
        fullName: updatedProfile.fullName,
        email: updatedProfile.email,
        organization: updatedProfile.companyName,
        avatarInitials: updatedProfile.avatarInitials,
      });
    }
    pushActivity('status', `Updated company profile for ${updatedProfile.companyName}`);
    showToast('Client profile saved.');
  };

  const handleViewProjectApplicants = (projectId) => {
    setApplicantProjectFilter(projectId);
    setActiveTab('applicants');
  };

  const pageMeta = {
    overview: {
      title: `Welcome back, ${profile?.fullName?.split(' ')[0] || 'Client'}`,
      subtitle: `${profile?.companyName || 'Your Company'} · Hiring snapshot, applicants, and active builds.`,
    },
    post: {
      title: 'Post a New Project',
      subtitle: 'Define scope, required stack, and budget to match with qualified university builders.',
    },
    projects: {
      title: 'Manage Projects',
      subtitle: 'Search, filter, edit details, update status, or delete your posted opportunities.',
    },
    applicants: {
      title: 'Student Applications',
      subtitle: 'Compare Smart Match %, review student portfolios, and accept or reject candidates.',
    },
    profile: {
      title: 'Client Profile',
      subtitle: 'Manage your contact and company information visible to students.',
    },
  };

  const activeMeta = pageMeta[activeTab] || pageMeta.overview;

  return (
    <DashboardLayout
      activeTab={activeTab}
      onTabChange={(tab) => {
        if (tab === 'applicants' && activeTab !== 'projects') {
          setApplicantProjectFilter('all');
        }
        setActiveTab(tab);
      }}
      navItems={CLIENT_NAV_ITEMS}
      workspaceLabel="Client Workspace"
      roleLabel="Client"
      calloutTitle="Live Two-Way Sync"
      calloutText="Projects you post and decisions you make sync directly with the Student Dashboard."
      calloutActionLabel="Post a project →"
      calloutTargetTab="post"
      notificationTab="applicants"
      userName={profile?.fullName || 'Maya Kapoor'}
      userInitials={profile?.avatarInitials || 'MK'}
      pageTitle={activeMeta.title}
      pageSubtitle={activeMeta.subtitle}
      counts={{
        projects: stats.totalProjects,
        applicants: stats.pendingApplicants,
      }}
      headerAction={
        <Button size="sm" onClick={() => setActiveTab('post')} className="hidden sm:inline-flex">
          <PlusCircle className="w-4 h-4" />
          Post Project
        </Button>
      }
    >
      {loading || !profile ? (
        <DashboardSkeleton />
      ) : (
        <>
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              {/* KPI Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <StatCard
                  icon={FolderKanban}
                  label="Total Projects"
                  value={stats.totalProjects}
                  trend={`${myProjects.filter((p) => p.status === 'Open').length} open for bids`}
                  accent="blue"
                />
                <StatCard
                  icon={Briefcase}
                  label="Active Projects"
                  value={stats.activeProjects}
                  trend="Open & In Progress"
                  accent="sky"
                />
                <StatCard
                  icon={Users}
                  label="Total Applicants"
                  value={stats.totalApplicants}
                  trend={`${stats.pendingApplicants} awaiting review`}
                  accent="amber"
                />
                <StatCard
                  icon={CheckCircle2}
                  label="Completed Projects"
                  value={stats.completedProjects}
                  trend="Delivered & closed"
                  accent="emerald"
                />
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    icon: FilePlus2,
                    title: 'Post a New Project',
                    desc: 'Publish scope, skills & budget',
                    onClick: () => setActiveTab('post'),
                  },
                  {
                    icon: UserCheck,
                    title: 'Review Applicants',
                    desc: `${stats.pendingApplicants} pending proposals ready`,
                    onClick: () => {
                      setApplicantProjectFilter('all');
                      setActiveTab('applicants');
                    },
                  },
                  {
                    icon: FolderKanban,
                    title: 'Manage Posted Projects',
                    desc: `Edit, filter or update ${stats.totalProjects} listings`,
                    onClick: () => setActiveTab('projects'),
                  },
                ].map(({ icon: Icon, title, desc, onClick }) => (
                  <button
                    key={title}
                    type="button"
                    onClick={onClick}
                    className="card-surface card-surface-hover rounded-2xl p-5 text-left flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-sky-500/15 border border-blue-200 dark:border-sky-400/25 flex items-center justify-center text-blue-600 dark:text-sky-400 shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-display font-bold text-slate-900 dark:text-slate-50 truncate">
                          {title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {desc}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>

              {/* Chart + Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 xl:col-span-8">
                  <ClientHiringChart data={hiringHistory} />
                </div>

                <div className="lg:col-span-5 xl:col-span-4 card-surface rounded-2xl p-5 sm:p-6 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-display font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                      <Activity className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                      Recent Activity
                    </h3>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      Live
                    </span>
                  </div>

                  <div className="space-y-3 flex-1 overflow-y-auto max-h-[260px] pr-1">
                    {activity.slice(0, 6).map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3.5 flex items-start gap-3"
                      >
                        <span
                          className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                            item.type === 'application'
                              ? 'bg-sky-500'
                              : item.type === 'project'
                              ? 'bg-blue-600'
                              : 'bg-emerald-500'
                          }`}
                        />
                        <div className="min-w-0 space-y-1">
                          <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                            {item.text}
                          </p>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatRelativeTime(item.time)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Top Smart-Matched Applicants */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                      Top Smart-Matched Applicants
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Highest skill overlap across your posted projects
                    </p>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setApplicantProjectFilter('all');
                      setActiveTab('applicants');
                    }}
                  >
                    View all applicants
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </div>

                {topApplicants.length === 0 ? (
                  <div className="card-surface rounded-2xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                    No applicants yet. Publish a project to start receiving matches.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {topApplicants.map(({ app, proj, match }) => (
                      <div
                        key={app.id}
                        className="card-surface card-surface-hover rounded-2xl p-5 flex flex-col justify-between gap-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-base font-display font-bold text-slate-900 dark:text-slate-50">
                                {app.studentName}
                              </span>
                              <Badge className={getStatusStyle(app.status)}>{app.status}</Badge>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                              {app.university}
                            </p>
                            <p className="text-xs text-blue-600 dark:text-sky-300 mt-1.5 line-clamp-1 font-medium">
                              {proj?.title}
                            </p>
                          </div>
                          <MatchRing percentage={match.percentage} size={50} strokeWidth={4.5} />
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                          <div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              Proposed Bid
                            </div>
                            <div className="text-sm font-mono font-bold text-slate-900 dark:text-slate-50">
                              {formatCurrency(app.proposedBudget)}
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => handleViewProjectApplicants(app.projectId)}
                          >
                            Review →
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* POST A PROJECT */}
          {activeTab === 'post' && (
            <div className="max-w-4xl animate-fade-in">
              <div className="card-surface rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="pb-4 border-b border-slate-200 dark:border-slate-700">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-sky-300 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Smart Match Ready
                  </div>
                  <h2 className="text-xl font-display font-bold text-slate-900 dark:text-slate-50">
                    Project Details
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Your project will publish immediately under{' '}
                    <strong className="text-slate-900 dark:text-slate-200">
                      {profile.companyName}
                    </strong>{' '}
                    and appear in the Student Dashboard.
                  </p>
                </div>

                <ProjectForm
                  onSubmit={handleCreateProject}
                  onCancel={() => setActiveTab('projects')}
                  submitLabel="Publish Project"
                  submitting={creating}
                />
              </div>
            </div>
          )}

          {/* MANAGE PROJECTS */}
          {activeTab === 'projects' && (
            <ClientProjectsTab
              projects={myProjects}
              applicantCounts={applicantCounts}
              onCreateClick={() => setActiveTab('post')}
              onUpdateProject={handleUpdateProject}
              onDeleteProject={handleDeleteProject}
              onViewApplicants={handleViewProjectApplicants}
            />
          )}

          {/* STUDENT APPLICATIONS */}
          {activeTab === 'applicants' && (
            <ClientApplicationsTab
              projects={myProjects}
              applicants={myApplicants}
              initialProjectFilter={applicantProjectFilter}
              onUpdateStatus={handleApplicantDecision}
            />
          )}

          {/* CLIENT PROFILE */}
          {activeTab === 'profile' && (
            <ClientProfileTab
              profile={profile}
              projectsCount={stats.totalProjects}
              onSaveProfile={handleSaveProfile}
            />
          )}
        </>
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </DashboardLayout>
  );
}
