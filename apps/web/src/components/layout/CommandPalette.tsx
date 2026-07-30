import React, { useState } from 'react';
import { useDevOS, DevOSTab } from '../../context/DevOSContext';
import {
  Search,
  Folder,
  Kanban,
  FileText,
  Code2,
  Database,
  Network,
  Lock,
  Rocket,
  Settings,
  Sparkles,
  ArrowRight,
  X
} from 'lucide-react';

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    projects,
    tasks,
    notes,
    snippets,
    sqlItems,
    apiCollections,
    credentials,
    setActiveProjectId,
    setActiveTab,
    setAiDrawerOpen
  } = useDevOS();

  const [query, setQuery] = useState('');

  if (!commandPaletteOpen) return null;

  const handleSelectTab = (tab: DevOSTab, projId?: string) => {
    if (projId) setActiveProjectId(projId);
    setActiveTab(tab);
    setCommandPaletteOpen(false);
    setQuery('');
  };

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );
  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(query.toLowerCase())
  );
  const filteredNotes = notes.filter((n) =>
    n.title.toLowerCase().includes(query.toLowerCase())
  );
  const filteredSnippets = snippets.filter((s) =>
    s.title.toLowerCase().includes(query.toLowerCase())
  );
  const filteredSql = sqlItems.filter((q) =>
    q.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-start justify-center pt-24 p-4 animate-in fade-in duration-200 select-none">
      <div className="bg-devos-card border border-devos-border rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[550px]">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-devos-border flex items-center gap-3 bg-devos-surface">
          <Search className="w-5 h-5 text-devos-accent" />
          <input
            type="text"
            placeholder="Type a command, search project, note, snippet, SQL or API request..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-devos-text placeholder-devos-muted outline-none font-medium"
            autoFocus
          />
          <button
            onClick={() => setCommandPaletteOpen(false)}
            className="p-1 rounded hover:bg-devos-hover text-devos-muted hover:text-devos-text"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-2 overflow-y-auto divide-y divide-devos-border/40 text-xs">
          {/* Quick Actions */}
          {!query && (
            <div className="py-2">
              <div className="px-3 text-[10px] font-bold text-devos-muted uppercase tracking-wider mb-1">
                Quick Actions
              </div>
              <button
                onClick={() => {
                  setCommandPaletteOpen(false);
                  setAiDrawerOpen(true);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-devos-surface text-devos-purple font-semibold transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-devos-purple" />
                  <span>Ask Groq AI Assistant (Explain Code, Optimize SQL, Tests)</span>
                </div>
                <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-devos-surface border border-devos-border text-devos-muted">
                  ⌘I
                </kbd>
              </button>
            </div>
          )}

          {/* Navigation Views */}
          <div className="py-2">
            <div className="px-3 text-[10px] font-bold text-devos-muted uppercase tracking-wider mb-1">
              Modules & Views
            </div>
            <div className="grid grid-cols-2 gap-1">
              <button
                onClick={() => handleSelectTab('dashboard')}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-devos-surface text-devos-text font-medium"
              >
                <Folder className="w-4 h-4 text-devos-accent" /> Home Dashboard
              </button>
              <button
                onClick={() => handleSelectTab('tasks')}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-devos-surface text-devos-text font-medium"
              >
                <Kanban className="w-4 h-4 text-devos-emerald" /> Kanban Board
              </button>
              <button
                onClick={() => handleSelectTab('snippets')}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-devos-surface text-devos-text font-medium"
              >
                <Code2 className="w-4 h-4 text-devos-cyan" /> Monaco Snippets
              </button>
              <button
                onClick={() => handleSelectTab('sql')}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-devos-surface text-devos-text font-medium"
              >
                <Database className="w-4 h-4 text-devos-amber" /> SQL Workbench
              </button>
              <button
                onClick={() => handleSelectTab('er_diagram')}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-devos-surface text-devos-text font-medium"
              >
                <Database className="w-4 h-4 text-devos-purple" /> Database ER Designer
              </button>
              <button
                onClick={() => handleSelectTab('api')}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-devos-surface text-devos-text font-medium"
              >
                <Network className="w-4 h-4 text-devos-rose" /> Mini Postman Client
              </button>
              <button
                onClick={() => handleSelectTab('vault')}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-devos-surface text-devos-text font-medium"
              >
                <Lock className="w-4 h-4 text-devos-cyan" /> Credentials Vault
              </button>
              <button
                onClick={() => handleSelectTab('deployments')}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-devos-surface text-devos-text font-medium"
              >
                <Rocket className="w-4 h-4 text-devos-emerald" /> Deployment Logs
              </button>
            </div>
          </div>

          {/* Filtered Projects */}
          {filteredProjects.length > 0 && (
            <div className="py-2">
              <div className="px-3 text-[10px] font-bold text-devos-muted uppercase tracking-wider mb-1">
                Projects
              </div>
              {filteredProjects.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleSelectTab('overview', p.id)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-devos-surface text-devos-text font-medium"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="font-semibold">{p.name}</span>
                    <span className="text-devos-muted text-[11px] font-normal truncate">{p.tagline}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-devos-muted" />
                </button>
              ))}
            </div>
          )}

          {/* Filtered Tasks */}
          {filteredTasks.length > 0 && (
            <div className="py-2">
              <div className="px-3 text-[10px] font-bold text-devos-muted uppercase tracking-wider mb-1">
                Tasks
              </div>
              {filteredTasks.map((t) => (
                <button
                  key={t.id}
                  onClick={() => handleSelectTab('tasks')}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-devos-surface text-devos-text font-medium"
                >
                  <div className="flex items-center gap-2">
                    <Kanban className="w-3.5 h-3.5 text-devos-emerald" />
                    <span>{t.title}</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-devos-surface text-devos-muted">
                    {t.status}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Command Palette Footer */}
        <div className="p-3 border-t border-devos-border bg-devos-surface flex items-center justify-between text-[11px] text-devos-muted">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-devos-card border border-devos-border font-mono text-[10px]">
                ↑↓
              </kbd>{' '}
              Navigate
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-devos-card border border-devos-border font-mono text-[10px]">
                ↵
              </kbd>{' '}
              Select
            </span>
          </div>
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-devos-card border border-devos-border font-mono text-[10px]">
              ESC
            </kbd>{' '}
            Close
          </span>
        </div>
      </div>
    </div>
  );
};
