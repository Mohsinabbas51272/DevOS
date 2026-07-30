import React, { useState, useEffect } from 'react';
import { useDevOS } from '../../context/DevOSContext';
import {
  Search,
  Sparkles,
  Sun,
  Moon,
  Zap,
  Bell,
  Clock,
  Play,
  Pause,
  ChevronRight,
  UserCheck
} from 'lucide-react';

export const Topbar: React.FC = () => {
  const {
    activeWorkspace,
    activeProject,
    activeTab,
    setCommandPaletteOpen,
    setAiDrawerOpen,
    theme,
    setTheme,
    addTimeLog
  } = useDevOS();

  // Stopwatch state
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);

  useEffect(() => {
    let interval: any = null;
    if (timerRunning) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerRunning]);

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStopTimer = () => {
    if (timerSeconds > 0) {
      addTimeLog({
        taskTitle: 'Current Workspace Session',
        durationSeconds: timerSeconds
      });
    }
    setTimerRunning(false);
    setTimerSeconds(0);
  };

  return (
    <header className="h-14 bg-devos-card border-b border-devos-border px-4 flex items-center justify-between select-none">
      {/* Breadcrumb Path */}
      <div className="flex items-center gap-2 text-xs">
        <span className="text-devos-muted font-medium">{activeWorkspace?.name || 'Workspace'}</span>
        <ChevronRight className="w-3.5 h-3.5 text-devos-border" />
        <span className="text-devos-text font-semibold flex items-center gap-1.5">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: activeProject?.color || '#5E6AD2' }}
          />
          {activeProject?.name || 'DevOS Core'}
        </span>
        <ChevronRight className="w-3.5 h-3.5 text-devos-border" />
        <span className="capitalize px-2 py-0.5 rounded bg-devos-surface text-devos-accent border border-devos-accent/30 font-mono text-[11px]">
          {activeTab.replace('_', ' ')}
        </span>
      </div>

      {/* Center Search Bar Trigger (Cmd+K) */}
      <button
        onClick={() => setCommandPaletteOpen(true)}
        className="w-80 flex items-center justify-between px-3 py-1.5 rounded-lg bg-devos-bg hover:bg-devos-surface border border-devos-border text-devos-muted hover:text-devos-text transition-all group shadow-inner"
      >
        <div className="flex items-center gap-2 text-xs">
          <Search className="w-3.5 h-3.5 text-devos-muted group-hover:text-devos-accent transition-colors" />
          <span className="truncate">Search notes, snippets, SQL, tasks...</span>
        </div>
        <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-devos-card border border-devos-border text-devos-muted">
          ⌘K
        </kbd>
      </button>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Active Task Stopwatch Widget */}
        <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-devos-surface border border-devos-border text-xs">
          <Clock className="w-3.5 h-3.5 text-devos-cyan" />
          <span className="font-mono font-bold text-devos-cyan text-xs">
            {formatTimer(timerSeconds)}
          </span>
          <button
            onClick={() => setTimerRunning(!timerRunning)}
            className="p-1 rounded hover:bg-devos-hover text-devos-text transition-colors"
            title={timerRunning ? 'Pause Stopwatch' : 'Start Stopwatch'}
          >
            {timerRunning ? (
              <Pause className="w-3 h-3 text-devos-amber" />
            ) : (
              <Play className="w-3 h-3 text-devos-emerald fill-current" />
            )}
          </button>
          {timerSeconds > 0 && (
            <button
              onClick={handleStopTimer}
              className="text-[10px] px-1.5 py-0.5 rounded bg-devos-rose/20 text-devos-rose hover:bg-devos-rose/40 font-semibold"
            >
              Log
            </button>
          )}
        </div>

        {/* AI Assistant Drawer Trigger */}
        <button
          onClick={() => setAiDrawerOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-devos-purple/15 text-devos-purple hover:bg-devos-purple/25 border border-devos-purple/30 text-xs font-semibold transition-all shadow-glow"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Copilot</span>
        </button>

        {/* Theme Switcher */}
        <div className="flex items-center p-0.5 rounded-lg bg-devos-surface border border-devos-border">
          <button
            onClick={() => setTheme('dark')}
            className={`p-1.5 rounded-md transition-colors ${
              theme === 'dark' ? 'bg-devos-accent text-white' : 'text-devos-muted hover:text-devos-text'
            }`}
            title="Dark Theme"
          >
            <Moon className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setTheme('cyberpunk')}
            className={`p-1.5 rounded-md transition-colors ${
              theme === 'cyberpunk' ? 'bg-devos-purple text-white' : 'text-devos-muted hover:text-devos-text'
            }`}
            title="Cyberpunk Theme"
          >
            <Zap className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setTheme('light')}
            className={`p-1.5 rounded-md transition-colors ${
              theme === 'light' ? 'bg-devos-accent text-white' : 'text-devos-muted hover:text-devos-text'
            }`}
            title="Light Theme"
          >
            <Sun className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Notifications */}
        <button className="p-2 rounded-lg bg-devos-surface hover:bg-devos-hover border border-devos-border text-devos-muted hover:text-devos-text relative transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-devos-accent animate-ping" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-devos-accent" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 pl-2 border-l border-devos-border">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-devos-accent to-devos-purple flex items-center justify-center font-bold text-xs text-white shadow-glow">
            AD
          </div>
        </div>
      </div>
    </header>
  );
};
