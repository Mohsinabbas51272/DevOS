import React, { useState } from 'react';
import { useDevOS, DeploymentItem } from '../../context/DevOSContext';
import {
  Rocket,
  Play,
  RotateCcw,
  Terminal,
  CheckCircle2,
  AlertOctagon,
  Clock,
  GitCommit,
  GitBranch
} from 'lucide-react';

export const DeploymentManager: React.FC = () => {
  const {
    deployments,
    triggerDeployment,
    rollbackDeployment,
    activeProject
  } = useDevOS();

  const [selectedEnv, setSelectedEnv] = useState<'Production' | 'Staging' | 'Development'>('Production');
  const [selectedDepId, setSelectedDepId] = useState<string>(deployments[0]?.id || '');

  const filteredDeployments = deployments.filter((d) => d.environment === selectedEnv);
  const currentDep = deployments.find((d) => d.id === selectedDepId) || filteredDeployments[0] || deployments[0];

  return (
    <div className="h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden select-none">
      {/* Top Header */}
      <div className="p-4 border-b border-devos-border bg-devos-card flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-devos-emerald/10 border border-devos-emerald/30 text-devos-emerald">
            <Rocket className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-devos-text flex items-center gap-2">
              Deployment Manager & Realtime Logs
            </h2>
            <p className="text-xs text-devos-muted">
              Monitoring builds for <span className="text-devos-cyan font-bold">{activeProject?.name}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Environment Switcher */}
          <div className="flex items-center p-1 rounded-lg bg-devos-surface border border-devos-border">
            {(['Production', 'Staging', 'Development'] as const).map((env) => (
              <button
                key={env}
                onClick={() => setSelectedEnv(env)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                  selectedEnv === env
                    ? 'bg-devos-accent text-white shadow-sm'
                    : 'text-devos-muted hover:text-devos-text'
                }`}
              >
                {env}
              </button>
            ))}
          </div>

          <button
            onClick={() => triggerDeployment(selectedEnv)}
            className="px-4 py-1.5 rounded-lg bg-devos-emerald text-white text-xs font-bold hover:bg-devos-emerald/90 flex items-center gap-1.5 shadow-glow-emerald transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Deploy to {selectedEnv}
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Deployment History List */}
        <div className="w-80 border-r border-devos-border bg-devos-card/50 flex flex-col shrink-0">
          <div className="p-3 border-b border-devos-border flex items-center justify-between">
            <span className="text-xs font-bold text-devos-muted uppercase tracking-wider">
              {selectedEnv} Releases ({filteredDeployments.length})
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {filteredDeployments.map((dep) => {
              const isSelected = dep.id === currentDep?.id;

              return (
                <div
                  key={dep.id}
                  onClick={() => setSelectedDepId(dep.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-devos-surface border-devos-emerald text-devos-text shadow-md'
                      : 'border-transparent text-devos-muted hover:text-devos-text hover:bg-devos-surface/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-devos-text font-mono">{dep.version}</span>
                    <span
                      className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded ${
                        dep.status === 'success'
                          ? 'bg-devos-emerald/20 text-devos-emerald border border-devos-emerald/30'
                          : dep.status === 'building'
                          ? 'bg-devos-amber/20 text-devos-amber animate-pulse'
                          : dep.status === 'rollback'
                          ? 'bg-devos-purple/20 text-devos-purple'
                          : 'bg-devos-rose/20 text-devos-rose'
                      }`}
                    >
                      {dep.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-devos-muted font-mono">
                    <div className="flex items-center gap-1">
                      <GitCommit className="w-3 h-3 text-devos-cyan" />
                      <span>{dep.commitHash}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <GitBranch className="w-3 h-3 text-devos-accent" />
                      <span>{dep.branch}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Log Terminal Viewer */}
        {currentDep ? (
          <div className="flex-1 flex flex-col bg-devos-bg overflow-hidden">
            {/* Action Bar */}
            <div className="p-3 border-b border-devos-border bg-devos-surface flex items-center justify-between">
              <div className="flex items-center gap-3 text-xs">
                <span className="font-bold text-devos-text">Release {currentDep.version}</span>
                <span className="text-devos-muted font-mono">({currentDep.commitHash})</span>
                <span className="text-devos-muted font-mono">By {currentDep.author}</span>
              </div>

              <button
                onClick={() => rollbackDeployment(currentDep.id)}
                className="px-3 py-1.5 rounded-lg bg-devos-rose/20 text-devos-rose hover:bg-devos-rose/30 border border-devos-rose/40 text-xs font-semibold flex items-center gap-1.5 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Rollback Version
              </button>
            </div>

            {/* Terminal Window */}
            <div className="flex-1 p-4 overflow-y-auto font-mono text-xs text-devos-emerald bg-devos-surface/90 space-y-1 select-text border border-devos-border">
              <div className="text-devos-muted mb-2">
                # DevOS Deployment Terminal Stream — {currentDep.environment} Build Pipeline
              </div>
              {currentDep.logs.map((logLine, idx) => (
                <div key={idx} className="leading-relaxed">
                  {logLine}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-xs text-devos-muted">
            No deployment logs found. Trigger a build above.
          </div>
        )}
      </div>
    </div>
  );
};
