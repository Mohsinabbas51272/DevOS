import React from 'react';
import { useDevOS } from '../../context/DevOSContext';
import {
  Kanban,
  FileText,
  Code2,
  Rocket,
  HardDrive,
  GitBranch,
  Calendar as CalendarIcon,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Plus
} from 'lucide-react';

export const HomeDashboard: React.FC = () => {
  const {
    activeWorkspace,
    projects,
    tasks,
    notes,
    snippets,
    deployments,
    setActiveTab,
    setActiveProjectId,
    updateTaskStatus
  } = useDevOS();

  const workspaceProjects = projects.filter((p) => p.workspaceId === activeWorkspace?.id);
  const pendingTasks = tasks.filter((t) => t.status !== 'done');
  const favoriteSnippets = snippets.filter((s) => s.isFavorite);

  return (
    <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-3.5rem)]">
      {/* Hero Welcome Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-devos-card via-devos-surface to-devos-card border border-devos-border relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-devos-accent/10 rounded-full filter blur-3xl -z-0 pointer-events-none" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-devos-accent/20 border border-devos-accent/30 text-devos-accent text-xs font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> DevOS Dashboard
              </span>
              <span className="text-xs text-devos-muted font-mono">{activeWorkspace?.name}</span>
            </div>
            <h1 className="text-2xl font-extrabold text-devos-text tracking-tight">
              Welcome back, Developer! 🚀
            </h1>
            <p className="text-xs text-devos-muted">
              You have <span className="text-devos-cyan font-bold">{pendingTasks.length} pending tasks</span> across{' '}
              <span className="text-devos-emerald font-bold">{workspaceProjects.length} projects</span> in this workspace.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('tasks')}
              className="px-4 py-2 rounded-xl bg-devos-accent text-white font-semibold text-xs shadow-glow hover:bg-devos-accent/90 transition-all flex items-center gap-2"
            >
              <Kanban className="w-4 h-4" /> Go to Kanban
            </button>
            <button
              onClick={() => setActiveTab('snippets')}
              className="px-4 py-2 rounded-xl bg-devos-surface text-devos-text font-semibold text-xs border border-devos-border hover:bg-devos-hover transition-all flex items-center gap-2"
            >
              <Code2 className="w-4 h-4 text-devos-cyan" /> New Snippet
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Widget 1: Today's Tasks */}
        <div className="bg-devos-card border border-devos-border rounded-xl p-4 space-y-3 shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-devos-muted flex items-center gap-2">
              <Kanban className="w-4 h-4 text-devos-emerald" /> Today's Tasks
            </h3>
            <button
              onClick={() => setActiveTab('tasks')}
              className="text-[11px] text-devos-accent hover:underline flex items-center gap-1 font-medium"
            >
              View all <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto pr-1 divide-y divide-devos-border/50">
            {tasks.slice(0, 5).map((task) => (
              <div key={task.id} className="pt-2 flex items-start justify-between group">
                <div className="flex items-start gap-2.5">
                  <button
                    onClick={() => updateTaskStatus(task.id, task.status === 'done' ? 'todo' : 'done')}
                    className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                      task.status === 'done'
                        ? 'bg-devos-emerald border-devos-emerald text-white'
                        : 'border-devos-border hover:border-devos-accent'
                    }`}
                  >
                    {task.status === 'done' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </button>
                  <div>
                    <div
                      className={`text-xs font-medium ${
                        task.status === 'done' ? 'line-through text-devos-muted' : 'text-devos-text'
                      }`}
                    >
                      {task.title}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-devos-muted mt-0.5">
                      <span className="uppercase font-bold text-devos-accent">{task.priority}</span>
                      {task.dueDate && <span>Due {task.dueDate}</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Widget 2: Recent Projects */}
        <div className="bg-devos-card border border-devos-border rounded-xl p-4 space-y-3 shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-devos-muted flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-devos-accent" /> Recent Projects
            </h3>
            <span className="text-[11px] font-mono text-devos-muted">{workspaceProjects.length} Active</span>
          </div>

          <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
            {workspaceProjects.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  setActiveProjectId(p.id);
                  setActiveTab('overview');
                }}
                className="p-3 rounded-lg bg-devos-surface border border-devos-border hover:border-devos-accent/60 cursor-pointer transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: p.color || '#5E6AD2' }}
                  />
                  <div>
                    <div className="text-xs font-semibold text-devos-text group-hover:text-devos-accent transition-colors">
                      {p.name}
                    </div>
                    <div className="text-[10px] text-devos-muted truncate max-w-[180px]">{p.tagline}</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-devos-muted group-hover:text-devos-accent transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* Widget 3: Deployments & Health Stream */}
        <div className="bg-devos-card border border-devos-border rounded-xl p-4 space-y-3 shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-devos-muted flex items-center gap-2">
              <Rocket className="w-4 h-4 text-devos-cyan" /> Deployments
            </h3>
            <button
              onClick={() => setActiveTab('deployments')}
              className="text-[11px] text-devos-accent hover:underline flex items-center gap-1 font-medium"
            >
              Logs <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
            {deployments.map((dep) => (
              <div key={dep.id} className="p-3 rounded-lg bg-devos-surface border border-devos-border space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-devos-text">{dep.environment}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-devos-surface border border-devos-border text-devos-cyan font-bold">
                      {dep.version}
                    </span>
                  </div>
                  <span
                    className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                      dep.status === 'success'
                        ? 'bg-devos-emerald/20 text-devos-emerald border border-devos-emerald/30'
                        : dep.status === 'building'
                        ? 'bg-devos-amber/20 text-devos-amber animate-pulse'
                        : 'bg-devos-rose/20 text-devos-rose'
                    }`}
                  >
                    {dep.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-devos-muted font-mono">
                  <span>Commit: {dep.commitHash}</span>
                  <span>Branch: {dep.branch}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Widget 4: Favorite Code Snippets */}
        <div className="bg-devos-card border border-devos-border rounded-xl p-4 space-y-3 shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-devos-muted flex items-center gap-2">
              <Code2 className="w-4 h-4 text-devos-amber" /> Favorite Snippets
            </h3>
            <button
              onClick={() => setActiveTab('snippets')}
              className="text-[11px] text-devos-accent hover:underline flex items-center gap-1 font-medium"
            >
              Open Workbench <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {favoriteSnippets.map((snip) => (
              <div
                key={snip.id}
                onClick={() => setActiveTab('snippets')}
                className="p-3 rounded-lg bg-devos-surface border border-devos-border hover:border-devos-cyan cursor-pointer transition-all space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-devos-text">{snip.title}</span>
                  <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-devos-cyan/20 text-devos-cyan font-bold">
                    {snip.language}
                  </span>
                </div>
                <p className="text-[10px] text-devos-muted truncate">{snip.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Widget 5: Recent Notes */}
        <div className="bg-devos-card border border-devos-border rounded-xl p-4 space-y-3 shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-devos-muted flex items-center gap-2">
              <FileText className="w-4 h-4 text-devos-accent" /> Recent Notes & Wiki
            </h3>
            <button
              onClick={() => setActiveTab('notes')}
              className="text-[11px] text-devos-accent hover:underline flex items-center gap-1 font-medium"
            >
              Wiki <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {notes.map((note) => (
              <div
                key={note.id}
                onClick={() => setActiveTab('notes')}
                className="p-3 rounded-lg bg-devos-surface border border-devos-border hover:border-devos-accent cursor-pointer transition-all space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-devos-text">{note.title}</span>
                  {note.isPinned && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-devos-accent/20 text-devos-accent">
                      PINNED
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-[10px] text-devos-muted">
                  {note.tags.map((t) => (
                    <span key={t} className="px-1.5 py-0.5 rounded bg-devos-surface text-devos-muted">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Widget 6: System Metrics & Storage Telemetry */}
        <div className="bg-devos-card border border-devos-border rounded-xl p-4 space-y-4 shadow-lg">
          <h3 className="text-xs font-bold uppercase tracking-wider text-devos-muted flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-devos-purple" /> Storage & Telemetry
          </h3>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span className="text-devos-muted">Workspace Storage</span>
                <span className="text-devos-text font-mono font-bold">1.4 GB / 10 GB</span>
              </div>
              <div className="w-full h-2 rounded-full bg-devos-surface overflow-hidden">
                <div className="h-full bg-gradient-to-r from-devos-accent to-devos-cyan w-[14%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span className="text-devos-muted">Redis Cache Utilization</span>
                <span className="text-devos-text font-mono font-bold">42 MB / 256 MB</span>
              </div>
              <div className="w-full h-2 rounded-full bg-devos-surface overflow-hidden">
                <div className="h-full bg-gradient-to-r from-devos-emerald to-devos-cyan w-[16%]" />
              </div>
            </div>

            <div className="p-3 rounded-lg bg-devos-surface border border-devos-border flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-devos-emerald" />
                <span className="text-devos-muted">API Latency Avg</span>
              </div>
              <span className="font-mono font-bold text-devos-emerald">18 ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
