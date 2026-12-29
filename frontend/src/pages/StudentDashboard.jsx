import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  DollarSign,
  Sparkles,
  Send,
  Briefcase,
  Search,
  SlidersHorizontal,
  ArrowRight,
  Compass,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import StatCard from '../components/dashboard/StatCard';
import EarningsChart from '../components/dashboard/EarningsChart';
import ProjectCard from '../components/dashboard/ProjectCard';
import ProjectDetailModal from '../components/dashboard/ProjectDetailModal';
import ApplyModal from '../components/dashboard/ApplyModal';
import ApplicationsTab from '../components/dashboard/ApplicationsTab';
import MilestonesTab from '../components/dashboard/MilestonesTab';
import PortfolioTab from '../components/dashboard/PortfolioTab';
import ProfileTab from '../components/dashboard/ProfileTab';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import MatchRing from '../components/common/MatchRing';
import EmptyState from '../components/common/EmptyState';
import Toast from '../components/common/Toast';
import { DashboardSkeleton, CardSkeleton } from '../components/common/Skeleton';
import { CATEGORIES } from '../data/mockData';
import { projectService } from '../services/projectService';
import { studentService } from '../services/studentService';
import { calculateSkillMatch } from '../utils/skillMatch';
import { formatCurrency, formatDate, getStatusStyle } from '../utils/formatters';
import { useAuth } from '../context/AuthContext';

export default function StudentDashboard() {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [applications, setApplications] = useState([]);
  const [assignedProjects, setAssignedProjects] = useState([]);
  const [earningsHistory, setEarningsHistory] = useState([]);

  // Browse filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [minMatch, setMinMatch] = useState(0);
  const [sortBy, setSortBy] = useState('match');

  // Modals & toast
  const [detailProject, setDetailProject] = useState(null);
  const [applyProject, setApplyProject] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3400);
  }, []);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const [bundle, projectList] = await Promise.all([
          studentService.getDashboardBundle(),
          projectService.listProjects(),
        ]);
        if (!active) return;

        // If the user registered/logged in with a custom name, reflect it in the dashboard greeting
        const mergedProfile =
          user?.role === 'STUDENT' && user?.fullName
            ? {
                ...bundle.profile,
                fullName: user.fullName,
                email: user.email || bundle.profile.email,
                avatarInitials: user.avatarInitials || bundle.profile.avatarInitials,
                university: user.organization || bundle.profile.university,
              }
            : bundle.profile;

        setProfile(mergedProfile);
        setApplications(bundle.applications);
        setAssignedProjects(bundle.assignedProjects);
        setEarningsHistory(bundle.earningsHistory);
        setProjects(projectList);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [user]);

  const appliedProjectIds = useMemo(
    () => new Set(applications.map((a) => a.projectId)),
    [applications]
  );

  // Live Smart Match calculations bound to profile.skills
  const projectsWithMatch = useMemo(() => {
    if (!profile) return [];
    return projects.map((project) => ({
      project,
      match: calculateSkillMatch(profile.skills, project.requiredSkills),
    }));
  }, [projects, profile]);

  const avgMatchScore = useMemo(() => {
    if (!projectsWithMatch.length) return 0;
    const sum = projectsWithMatch.reduce((acc, item) => acc + item.match.percentage, 0);
    return Math.round(sum / projectsWithMatch.length);
  }, [projectsWithMatch]);

  const filteredBrowseProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = projectsWithMatch.filter(({ project, match }) => {
      const catOk =
        selectedCategory === 'All Categories' || project.category === selectedCategory;
      const matchOk = match.percentage >= minMatch;
      const queryOk =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.clientName.toLowerCase().includes(q) ||
        project.requiredSkills.some((s) => s.toLowerCase().includes(q));
      return catOk && matchOk && queryOk;
    });

    if (sortBy === 'match') {
      list.sort((a, b) => b.match.percentage - a.match.percentage);
    } else if (sortBy === 'budget') {
      list.sort((a, b) => b.project.budgetMax - a.project.budgetMax);
    } else if (sortBy === 'newest') {
      list.sort((a, b) => new Date(b.project.postedAt) - new Date(a.project.postedAt));
    }
    return list;
  }, [projectsWithMatch, searchQuery, selectedCategory, minMatch, sortBy]);

  const topRecommended = useMemo(() => {
    return [...projectsWithMatch]
      .filter(({ project }) => !appliedProjectIds.has(project.id))
      .sort((a, b) => b.match.percentage - a.match.percentage)
      .slice(0, 3);
  }, [projectsWithMatch, appliedProjectIds]);

  // Handlers
  const handleApplySubmit = async (project, formValues) => {
    const created = await projectService.submitApplication(project.id, {
      projectTitle: project.title,
      clientName: project.clientName,
      requiredSkills: project.requiredSkills,
      ...formValues,
    });
    const nextApps = [created, ...applications];
    setApplications(nextApps);
    studentService.saveApplicationsLocal(nextApps);
    setProjects((prev) =>
      prev.map((p) =>
        p.id === project.id ? { ...p, applicantsCount: p.applicantsCount + 1 } : p
      )
    );
    showToast(`Proposal sent to ${project.clientName}!`);
  };

  const handleWithdrawApp = (appId) => {
    const nextApps = applications.filter((a) => a.id !== appId);
    setApplications(nextApps);
    studentService.saveApplicationsLocal(nextApps);
    showToast('Application withdrawn.', 'info');
  };

  const handleCycleMilestone = (projectId, milestoneId, nextStatus) => {
    const nextAssigned = assignedProjects.map((proj) => {
      if (proj.id !== projectId) return proj;
      const updatedMs = proj.milestones.map((ms) =>
        ms.id === milestoneId ? { ...ms, status: nextStatus } : ms
      );
      const allDone = updatedMs.every((m) => m.status === 'Completed');
      return { ...proj, milestones: updatedMs, status: allDone ? 'Completed' : 'In Progress' };
    });
    setAssignedProjects(nextAssigned);
    studentService.saveAssignedProjectsLocal(nextAssigned);
    showToast(`Milestone marked as "${nextStatus}".`);
  };

  const handleAddPortfolio = (item) => {
    const nextProfile = { ...profile, portfolio: [item, ...profile.portfolio] };
    setProfile(nextProfile);
    studentService.saveProfileLocal(nextProfile);
    showToast('Portfolio project added.');
  };

  const handleDeletePortfolio = (itemId) => {
    const nextProfile = {
      ...profile,
      portfolio: profile.portfolio.filter((p) => p.id !== itemId),
    };
    setProfile(nextProfile);
    studentService.saveProfileLocal(nextProfile);
    showToast('Portfolio item removed.', 'info');
  };

  const handleSaveProfile = (updatedProfile) => {
    setProfile(updatedProfile);
    studentService.saveProfileLocal(updatedProfile);
    if (user?.role === 'STUDENT') {
      updateUser({ fullName: updatedProfile.fullName });
    }
    showToast('Profile details saved.');
  };

  const handleSkillsChange = (nextSkills) => {
    const nextProfile = { ...profile, skills: nextSkills };
    setProfile(nextProfile);
    studentService.saveProfileLocal(nextProfile);
    showToast('Skills updated — Smart Match scores recalculated!');
  };

  const pageMeta = {
    overview: {
      title: `Welcome back, ${profile?.fullName?.split(' ')[0] || 'Student'}`,
      subtitle: 'Here is your freelancing snapshot, live skill matches, and milestone progress.',
    },
    browse: {
      title: 'Browse Projects',
      subtitle: 'Search, filter, and apply to open startup roles ranked by Smart Match.',
    },
    applications: {
      title: 'My Applications',
      subtitle: 'Track proposals, shortlisted reviews, and client decisions.',
    },
    milestones: {
      title: 'Active Projects & Milestones',
      subtitle: 'Deliver work cleanly and click any milestone to update its status.',
    },
    portfolio: {
      title: 'Portfolio Showcase',
      subtitle: 'Manage the projects clients see when reviewing your proposals.',
    },
    profile: {
      title: 'Profile & Skills',
      subtitle: 'Manage your student profile and technical skills powering Smart Match.',
    },
  };

  const activeMeta = pageMeta[activeTab] || pageMeta.overview;

  return (
    <DashboardLayout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      studentName={profile?.fullName || 'Aarav Mehta'}
      studentInitials={profile?.avatarInitials || 'AM'}
      pageTitle={activeMeta.title}
      pageSubtitle={activeMeta.subtitle}
      counts={{
        browse: projects.length,
        applications: applications.filter((a) => a.status === 'Pending' || a.status === 'Shortlisted').length,
        milestones: assignedProjects.length,
      }}
      headerAction={
        <Button size="sm" onClick={() => setActiveTab('browse')} className="hidden sm:inline-flex">
          <Compass className="w-4 h-4" />
          Find Projects
        </Button>
      }
    >
      {loading || !profile ? (
        <DashboardSkeleton />
      ) : (
        <>
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <StatCard
                  icon={DollarSign}
                  label="Total Earnings"
                  value={formatCurrency(profile.totalEarnings)}
                  trend="+24% vs last quarter"
                  accent="emerald"
                />
                <StatCard
                  icon={Sparkles}
                  label="Avg. Smart Match"
                  value={`${avgMatchScore}%`}
                  trend={`Across ${projects.length} open projects`}
                  accent="sky"
                />
                <StatCard
                  icon={Send}
                  label="Active Applications"
                  value={applications.filter((a) => a.status !== 'Rejected').length}
                  trend={`${applications.filter((a) => a.status === 'Shortlisted').length} shortlisted`}
                  accent="blue"
                />
                <StatCard
                  icon={Briefcase}
                  label="Assigned Projects"
                  value={assignedProjects.length}
                  trend={`${profile.completedProjects} completed overall`}
                  accent="amber"
                />
              </div>

              {/* Chart + Recent Applications */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 xl:col-span-8">
                  <EarningsChart data={earningsHistory} />
                </div>

                <div className="lg:col-span-5 xl:col-span-4 card-surface rounded-2xl p-5 sm:p-6 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-display font-bold text-slate-900 dark:text-slate-50">
                      Recent Applications
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab('applications')}
                      className="text-xs font-medium text-blue-600 dark:text-sky-400 hover:underline"
                    >
                      View all →
                    </button>
                  </div>

                  <div className="space-y-3 flex-1">
                    {applications.slice(0, 4).map((app) => (
                      <div
                        key={app.id}
                        className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3.5 space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-sm font-semibold text-slate-900 dark:text-slate-50 line-clamp-1">
                            {app.projectTitle}
                          </div>
                          <Badge className={getStatusStyle(app.status)}>{app.status}</Badge>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                          <span>{app.clientName}</span>
                          <span className="font-mono text-slate-700 dark:text-slate-300">
                            {formatCurrency(app.proposedBudget)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Active Milestone Progress */}
              <div className="card-surface rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-base font-display font-bold text-slate-900 dark:text-slate-50">
                      Active Project Milestones
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Upcoming deliverables across your current engagements
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('milestones')}
                    className="text-xs font-medium text-blue-600 dark:text-sky-400 hover:underline"
                  >
                    Manage milestones →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {assignedProjects.map((proj) => {
                    const done = proj.milestones.filter((m) => m.status === 'Completed').length;
                    const pct = Math.round((done / Math.max(1, proj.milestones.length)) * 100);
                    return (
                      <div
                        key={proj.id}
                        className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                              {proj.title}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
                              <span>{proj.clientName}</span>
                              <span>•</span>
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {formatDate(proj.deadline)}
                              </span>
                            </div>
                          </div>
                          <span className="font-mono text-sm font-bold text-blue-600 dark:text-sky-400">
                            {pct}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-blue-600 dark:bg-sky-400 transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            {done} / {proj.milestones.length} milestones complete
                          </span>
                          <span className="font-mono text-slate-700 dark:text-slate-300">
                            {formatCurrency(proj.budget)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Top Smart-Matched Projects */}
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                      Top Smart Matches for You
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Based on your {profile.skills.length} listed skills
                    </p>
                  </div>
                  <Button variant="secondary" size="sm" onClick={() => setActiveTab('browse')}>
                    See all
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {topRecommended.map(({ project, match }) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      match={match}
                      alreadyApplied={appliedProjectIds.has(project.id)}
                      onViewDetails={setDetailProject}
                      onApply={setApplyProject}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* BROWSE PROJECTS TAB */}
          {activeTab === 'browse' && (
            <div className="space-y-6 animate-fade-in">
              <div className="card-surface rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
                  <div className="md:col-span-5 relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by title, client, or skill (e.g., Spring Boot)"
                      className="input-surface w-full pl-10 pr-4 py-2.5 rounded-xl text-sm"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <select
                      value={minMatch}
                      onChange={(e) => setMinMatch(Number(e.target.value))}
                      className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
                    >
                      <option value={0}>Any Match %</option>
                      <option value={40}>40%+ Match</option>
                      <option value={60}>60%+ Match</option>
                      <option value={80}>80%+ Match</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="input-surface w-full px-3.5 py-2.5 rounded-xl text-sm"
                    >
                      <option value="match">Sort: Best Match</option>
                      <option value="budget">Sort: Highest Budget</option>
                      <option value="newest">Sort: Newest</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
                    Showing{' '}
                    <strong className="text-slate-900 dark:text-white">
                      {filteredBrowseProjects.length}
                    </strong>{' '}
                    of {projects.length} open projects
                  </span>
                  <div className="flex items-center gap-2">
                    <MatchRing percentage={avgMatchScore} size={28} strokeWidth={3} />
                    <span>Average profile match: {avgMatchScore}%</span>
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {[1, 2, 3].map((i) => (
                    <CardSkeleton key={i} />
                  ))}
                </div>
              ) : filteredBrowseProjects.length === 0 ? (
                <EmptyState
                  icon={Compass}
                  title="No matching projects found"
                  description="Try clearing your search term, lowering the minimum Smart Match %, or selecting All Categories."
                  actionLabel="Reset Filters"
                  onAction={() => {
                    setSearchQuery('');
                    setSelectedCategory('All Categories');
                    setMinMatch(0);
                  }}
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredBrowseProjects.map(({ project, match }) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      match={match}
                      alreadyApplied={appliedProjectIds.has(project.id)}
                      onViewDetails={setDetailProject}
                      onApply={setApplyProject}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* APPLICATIONS TAB */}
          {activeTab === 'applications' && (
            <ApplicationsTab
              applications={applications}
              studentSkills={profile.skills}
              onWithdraw={handleWithdrawApp}
              onBrowseProjects={() => setActiveTab('browse')}
            />
          )}

          {/* MILESTONES TAB */}
          {activeTab === 'milestones' && (
            <MilestonesTab
              projects={assignedProjects}
              onCycleMilestone={handleCycleMilestone}
            />
          )}

          {/* PORTFOLIO TAB */}
          {activeTab === 'portfolio' && (
            <PortfolioTab
              items={profile.portfolio}
              onAddItem={handleAddPortfolio}
              onDeleteItem={handleDeletePortfolio}
            />
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <ProfileTab
              profile={profile}
              onSaveProfile={handleSaveProfile}
              onSkillsChange={handleSkillsChange}
            />
          )}
        </>
      )}

      {/* Modals */}
      <ProjectDetailModal
        project={detailProject}
        match={
          detailProject && profile
            ? calculateSkillMatch(profile.skills, detailProject.requiredSkills)
            : null
        }
        alreadyApplied={detailProject ? appliedProjectIds.has(detailProject.id) : false}
        onClose={() => setDetailProject(null)}
        onApply={setApplyProject}
      />

      <ApplyModal
        project={applyProject}
        match={
          applyProject && profile
            ? calculateSkillMatch(profile.skills, applyProject.requiredSkills)
            : null
        }
        onClose={() => setApplyProject(null)}
        onSubmit={handleApplySubmit}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </DashboardLayout>
  );
}
