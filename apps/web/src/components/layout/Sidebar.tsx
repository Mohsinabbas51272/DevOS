import React, { useState } from 'react';
import { useDevOS, DevOSTab } from '../../context/DevOSContext';
import {
  LayoutDashboard,
  Kanban,
  FileText,
  Code2,
  Database,
  Network,
  Lock,
  Rocket,
  FolderGit2,
  Bookmark,
  Users2,
  Clock,
  GitBranch,
  Settings,
  ChevronDown,
  Plus,
  Terminal,
  Building2,
  User,
  Briefcase,
  Layers,
  Sparkles
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const {
    workspaces,
    activeWorkspaceId,
    setActiveWorkspaceId,
    projects,
    activeProjectId,
    setActiveProjectId,
    activeTab,
    setActiveTab,
    addProject,
    setAiDrawerOpen
  } = useDevOS();

  const [wsDropdownOpen, setWsDropdownOpen] = useState(false);
  const [newProjectModalOpen, setNewProjectModalOpen] = useState(false);
  const [newProjName, setNewProjName] = useState('');
  const [newProjTagline, setNewProjTagline] = useState('');

  const currentWorkspace = workspaces.find((w) => w.id === activeWorkspaceId) || workspaces[0];
  const workspaceProjects = projects.filter((p) => p.workspaceId === activeWorkspaceId);

  const getWorkspaceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2':
        return <Building2 className="w-4 h-4 text-devos-accent" />;
      case 'Briefcase':
        return <Briefcase className="w-4 h-4 text-devos-emerald" />;
      default:
        return <User className="w-4 h-4 text-devos-cyan" />;
    }
  };

  const navItems: { id: DevOSTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'dashboard', label: 'Home Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'tasks', label: 'Tasks & Kanban', icon: <Kanban className="w-4 h-4" /> },
    { id: 'notes', label: 'Notes & Wiki', icon: <FileText className="w-4 h-4" /> },
    { id: 'snippets', label: 'Code Snippets', icon: <Code2 className="w-4 h-4" /> },
    { id: 'sql', label: 'SQL Library', icon: <Database className="w-4 h-4" /> },
    { id: 'er_diagram', label: 'Database Designer', icon: <Layers className="w-4 h-4" />, badge: 'ER' },
    { id: 'api', label: 'API Manager', icon: <Network className="w-4 h-4" />, badge: 'Postman' },
    { id: 'vault', label: 'Credentials Vault', icon: <Lock className="w-4 h-4" /> },
    { id: 'deployments', label: 'Deployment Manager', icon: <Rocket className="w-4 h-4" /> },
    { id: 'files', label: 'File Manager', icon: <FolderGit2 className="w-4 h-4" /> },
    { id: 'bookmarks', label: 'Bookmarks', icon: <Bookmark className="w-4 h-4" /> },
    { id: 'meetings', label: 'Meeting Notes', icon: <Users2 className="w-4 h-4" /> },
    { id: 'time', label: 'Time Tracker', icon: <Clock className="w-4 h-4" /> },
    { id: 'changelog', label: 'Changelog', icon: <GitBranch className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> }
  ];

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjName.trim()) return;
    addProject({
      name: newProjName,
      tagline: newProjTagline || 'Project tagline'
    });
    setNewProjName('');
    setNewProjTagline('');
    setNewProjectModalOpen(false);
  };

  return (
    <aside className="w-64 bg-devos-card border-r border-devos-border flex flex-col h-screen select-none shrink-0">
      {/* Brand Header */}
      <div className="p-4 border-b border-devos-border flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-devos-accent to-devos-cyan flex items-center justify-center shadow-glow">
            <Terminal className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-extrabold text-base tracking-wide text-devos-text flex items-center gap-1.5">
              DevOS
              <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-devos-accent/20 text-devos-accent border border-devos-accent/30">
                PRO
              </span>
            </h1>
            <p className="text-[10px] text-devos-muted tracking-tight truncate max-w-[130px]">
              One Workspace. Zero Chaos.
            </p>
          </div>
        </div>
      </div>

      {/* Workspace Switcher */}
      <div className="p-3 border-b border-devos-border relative">
        <label className="text-[10px] uppercase font-bold text-devos-muted px-2 mb-1 block tracking-wider">
          Workspace
        </label>
        <button
          onClick={() => setWsDropdownOpen(!wsDropdownOpen)}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-devos-surface hover:bg-devos-hover border border-devos-border transition-colors text-left"
        >
          <div className="flex items-center gap-2 truncate">
            {getWorkspaceIcon(currentWorkspace.icon)}
            <span className="text-xs font-semibold text-devos-text truncate">{currentWorkspace.name}</span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-devos-muted shrink-0" />
        </button>

        {wsDropdownOpen && (
          <div className="absolute top-full left-3 right-3 mt-1 bg-devos-surface border border-devos-border rounded-lg shadow-2xl z-50 py-1 divide-y divide-devos-border/50">
            {workspaces.map((ws) => (
              <button
                key={ws.id}
                onClick={() => {
                  setActiveWorkspaceId(ws.id);
                  setWsDropdownOpen(false);
                  const firstProj = projects.find((p) => p.workspaceId === ws.id);
                  if (firstProj) setActiveProjectId(firstProj.id);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left transition-colors ${
                  ws.id === activeWorkspaceId
                    ? 'bg-devos-accent/15 text-devos-accent font-medium'
                    : 'text-devos-muted hover:text-devos-text hover:bg-devos-hover'
                }`}
              >
                <div className="flex items-center gap-2">
                  {getWorkspaceIcon(ws.icon)}
                  <span>{ws.name}</span>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-devos-border text-devos-muted">
                  {ws.type}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Projects List */}
      <div className="px-3 py-2 border-b border-devos-border">
        <div className="flex items-center justify-between px-2 mb-1.5">
          <span className="text-[10px] uppercase font-bold text-devos-muted tracking-wider">
            Projects ({workspaceProjects.length})
          </span>
          <button
            onClick={() => setNewProjectModalOpen(true)}
            className="p-1 rounded hover:bg-devos-hover text-devos-muted hover:text-devos-text transition-colors"
            title="Create Project"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
          {workspaceProjects.map((p) => (
            <button
              key={p.id}
              onClick={() => setActiveProjectId(p.id)}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs transition-colors ${
                p.id === activeProjectId
                  ? 'bg-devos-accent text-white font-medium shadow-sm'
                  : 'text-devos-muted hover:text-devos-text hover:bg-devos-surface'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: p.color || '#5E6AD2' }}
                />
                <span className="truncate">{p.name}</span>
              </div>
              <span className="text-[9px] uppercase px-1 rounded bg-devos-border text-devos-muted">{p.status}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Navigation Items */}
      <nav className="flex-1 px-3 py-3 overflow-y-auto space-y-0.5">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-all ${
                isActive
                  ? 'bg-devos-surface text-devos-accent font-semibold border border-devos-accent/30 shadow-sm'
                  : 'text-devos-muted hover:text-white hover:bg-devos-surface/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className={isActive ? 'text-devos-accent' : 'text-devos-muted'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-devos-accent/20 text-devos-accent border border-devos-accent/30">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Groq AI Banner */}
      <div className="p-3 border-t border-devos-border">
        <button
          onClick={() => setAiDrawerOpen(true)}
          className="w-full flex items-center justify-between p-2.5 rounded-lg bg-gradient-to-r from-devos-purple/20 to-devos-accent/20 border border-devos-purple/30 hover:border-devos-purple/60 transition-all group"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-devos-purple animate-pulse" />
            <div className="text-left">
              <div className="text-xs font-semibold text-white group-hover:text-devos-purple transition-colors">
                Groq AI Assistant
              </div>
              <div className="text-[9px] text-devos-muted">Code, SQL & Tests</div>
            </div>
          </div>
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-devos-purple/30 text-devos-text font-bold">
            Ask
          </span>
        </button>
      </div>

      {/* New Project Modal */}
      {newProjectModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-devos-card border border-devos-border rounded-xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-devos-text flex items-center gap-2">
              <Plus className="w-5 h-5 text-devos-accent" /> Create New Project
            </h3>
            <form onSubmit={handleCreateProject} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-devos-text block mb-1">Project Name</label>
                <input
                  type="text"
                  placeholder="e.g. Next.js SaaS Engine"
                  value={newProjName}
                  onChange={(e) => setNewProjName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                  autoFocus
                />
              </div>
              <div>
                <label className="text-xs font-bold text-devos-text block mb-1">Tagline</label>
                <input
                  type="text"
                  placeholder="e.g. Realtime telemetry pipeline"
                  value={newProjTagline}
                  onChange={(e) => setNewProjTagline(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setNewProjectModalOpen(false)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-devos-muted hover:text-devos-text hover:bg-devos-hover"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-devos-accent text-white hover:bg-devos-accent/90"
                >
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </aside>
  );
};
