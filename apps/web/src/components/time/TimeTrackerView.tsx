import React from 'react';
import { useDevOS } from '../../context/DevOSContext';
import { Clock, Play, Pause, BarChart3, CheckCircle } from 'lucide-react';

export const TimeTrackerView: React.FC = () => {
  const { timeLogs, activeProject } = useDevOS();
  const projectLogs = timeLogs.filter((l) => l.projectId === activeProject?.id) || timeLogs;

  const totalSeconds = projectLogs.reduce((acc, curr) => acc + curr.durationSeconds, 0);
  const totalHours = (totalSeconds / 3600).toFixed(2);

  return (
    <div className="p-6 space-y-6 h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden select-none">
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-devos-cyan/10 border border-devos-cyan/30 text-devos-cyan">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-devos-text flex items-center gap-2">
              Time Tracker & Productivity Reports
            </h2>
            <p className="text-xs text-devos-muted">
              Logged hours for <span className="text-devos-cyan font-bold">{activeProject?.name}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-devos-surface border border-devos-border flex items-center gap-3">
            <span className="text-xs text-devos-muted">Total Time Logged:</span>
            <span className="text-sm font-extrabold text-devos-cyan font-mono">{totalHours} Hours</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 overflow-y-auto pr-1">
        {/* Metric Cards */}
        <div className="bg-devos-card border border-devos-border rounded-xl p-5 space-y-3 shadow-lg">
          <h3 className="text-xs font-bold uppercase tracking-wider text-devos-muted flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-devos-emerald" /> Productivity Summary
          </h3>
          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between p-2 rounded-lg bg-devos-surface border border-devos-border">
              <span className="text-devos-muted">Today's Focus:</span>
              <span className="text-devos-text font-bold">2h 45m</span>
            </div>
            <div className="flex justify-between p-2 rounded-lg bg-devos-surface border border-devos-border">
              <span className="text-devos-muted">Weekly Total:</span>
              <span className="text-devos-cyan font-bold">18h 20m</span>
            </div>
          </div>
        </div>

        {/* Logs Table */}
        <div className="md:col-span-2 bg-devos-card border border-devos-border rounded-xl p-5 space-y-4 shadow-lg flex flex-col">
          <h3 className="text-xs font-bold uppercase tracking-wider text-devos-muted">Time Entry Logs</h3>

          <div className="flex-1 overflow-y-auto space-y-2 font-mono text-xs">
            {projectLogs.map((log) => {
              const mins = Math.floor(log.durationSeconds / 60);

              return (
                <div
                  key={log.id}
                  className="p-3 rounded-lg bg-devos-surface border border-devos-border flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-devos-emerald" />
                    <div>
                      <div className="text-devos-text font-semibold">{log.taskTitle}</div>
                      <div className="text-[10px] text-devos-muted">{log.date}</div>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded bg-devos-surface border border-devos-border text-devos-cyan font-bold">
                    {mins} mins
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
