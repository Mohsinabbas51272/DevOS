import React, { useState } from 'react';
import { useDevOS } from '../../context/DevOSContext';
import { GitBranch, Plus, CheckCircle, ShieldAlert, Trash2 } from 'lucide-react';

export const ChangelogView: React.FC = () => {
  const { changelogs, activeProject } = useDevOS();
  const projectLogs = changelogs.filter((c) => c.projectId === activeProject?.id) || changelogs;

  return (
    <div className="p-6 space-y-6 h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden select-none">
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-devos-purple/10 border border-devos-purple/30 text-devos-purple">
            <GitBranch className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-devos-text flex items-center gap-2">
              Project Release Changelog
            </h2>
            <p className="text-xs text-devos-muted">
              Release version history for <span className="text-devos-cyan font-bold">{activeProject?.name}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 flex-1 overflow-y-auto pr-1">
        {projectLogs.map((log) => (
          <div
            key={log.id}
            className="bg-devos-card border border-devos-border rounded-xl p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-devos-border pb-3">
              <div className="flex items-center gap-3">
                <span className="text-base font-extrabold text-devos-text font-mono">{log.version}</span>
                <span className="text-xs text-devos-muted font-mono">Released {log.date}</span>
              </div>
              <span className="text-xs text-devos-cyan font-mono font-bold">Author: {log.author}</span>
            </div>

            {/* Added */}
            {log.added.length > 0 && (
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase text-devos-emerald tracking-wider flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5" /> Added
                </span>
                <ul className="list-disc list-inside text-xs text-devos-muted space-y-1">
                  {log.added.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Fixed */}
            {log.fixed.length > 0 && (
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase text-devos-cyan tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" /> Fixed
                </span>
                <ul className="list-disc list-inside text-xs text-devos-muted space-y-1">
                  {log.fixed.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
