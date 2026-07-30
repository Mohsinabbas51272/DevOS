import React from 'react';
import { useDevOS, AppTheme } from '../../context/DevOSContext';
import {
  Settings,
  Moon,
  Zap,
  Sun,
  Keyboard,
  Download,
  ShieldCheck,
  User,
  Check
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { theme, setTheme, activeWorkspace, projects, tasks, notes, snippets } = useDevOS();

  const handleExportBackup = () => {
    const backupData = {
      workspace: activeWorkspace,
      projects,
      tasks,
      notes,
      snippets,
      exportedAt: new Date().toISOString()
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `DevOS_Backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="p-6 space-y-6 h-[calc(100vh-3.5rem)] flex flex-col overflow-y-auto select-none">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-devos-accent/10 border border-devos-accent/30 text-devos-accent">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-devos-text flex items-center gap-2">
              Workspace Settings & Preferences
            </h2>
            <p className="text-xs text-devos-muted">
              Customize design aesthetics, themes, and shortcuts
            </p>
          </div>
        </div>

        <button
          onClick={handleExportBackup}
          className="px-4 py-2 rounded-xl bg-devos-surface hover:bg-devos-hover border border-devos-border text-devos-text text-xs font-semibold flex items-center gap-2 transition-all shadow-sm"
        >
          <Download className="w-4 h-4 text-devos-cyan" /> Export JSON Workspace Backup
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Theme Engine */}
        <div className="bg-devos-card border border-devos-border rounded-xl p-5 space-y-4 shadow-lg">
          <h3 className="text-xs font-bold uppercase tracking-wider text-devos-muted flex items-center gap-2">
            <Sun className="w-4 h-4 text-devos-amber" /> UI Visual Theme Engine
          </h3>

          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setTheme('dark')}
              className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                theme === 'dark'
                  ? 'bg-devos-surface border-devos-accent text-devos-text shadow-glow font-bold'
                  : 'bg-devos-card border-devos-border text-devos-muted hover:text-devos-text'
              }`}
            >
              <Moon className="w-6 h-6 text-devos-accent" />
              <span className="text-xs font-bold">Linear Dark</span>
            </button>

            <button
              onClick={() => setTheme('cyberpunk')}
              className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                theme === 'cyberpunk'
                  ? 'bg-devos-surface border-devos-purple text-devos-text shadow-glow font-bold'
                  : 'bg-devos-card border-devos-border text-devos-muted hover:text-devos-text'
              }`}
            >
              <Zap className="w-6 h-6 text-devos-purple animate-pulse" />
              <span className="text-xs font-bold">Cyberpunk</span>
            </button>

            <button
              onClick={() => setTheme('light')}
              className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                theme === 'light'
                  ? 'bg-devos-surface border-devos-accent text-devos-text shadow-glow font-bold'
                  : 'bg-devos-card border-devos-border text-devos-muted hover:text-devos-text'
              }`}
            >
              <Sun className="w-6 h-6 text-devos-amber" />
              <span className="text-xs font-bold">Modern Light</span>
            </button>
          </div>
        </div>

        {/* Keyboard Shortcuts */}
        <div className="bg-devos-card border border-devos-border rounded-xl p-5 space-y-4 shadow-lg">
          <h3 className="text-xs font-bold uppercase tracking-wider text-devos-muted flex items-center gap-2">
            <Keyboard className="w-4 h-4 text-devos-cyan" /> Raycast Keyboard Shortcuts
          </h3>

          <div className="space-y-2 font-mono text-xs text-devos-muted">
            <div className="flex justify-between p-2 rounded bg-devos-surface border border-devos-border">
              <span className="font-semibold text-devos-text">Global Command Palette Search</span>
              <kbd className="px-2 py-0.5 rounded bg-devos-card border border-devos-border text-devos-text text-[10px] font-bold">
                ⌘K
              </kbd>
            </div>

            <div className="flex justify-between p-2 rounded bg-devos-surface border border-devos-border">
              <span className="font-semibold text-devos-text">Trigger Groq AI Assistant</span>
              <kbd className="px-2 py-0.5 rounded bg-devos-card border border-devos-border text-devos-text text-[10px] font-bold">
                ⌘I
              </kbd>
            </div>

            <div className="flex justify-between p-2 rounded bg-devos-surface border border-devos-border">
              <span className="font-semibold text-devos-text">Close Active Modal</span>
              <kbd className="px-2 py-0.5 rounded bg-devos-card border border-devos-border text-devos-text text-[10px] font-bold">
                ESC
              </kbd>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
