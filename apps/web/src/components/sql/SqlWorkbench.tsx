import React, { useState } from 'react';
import { useDevOS, SqlQueryItem } from '../../context/DevOSContext';
import Editor from '@monaco-editor/react';
import {
  Database,
  Play,
  Plus,
  Layers,
  Save,
  CheckCircle,
  Table,
  Clock,
  Sparkles
} from 'lucide-react';

export const SqlWorkbench: React.FC = () => {
  const {
    sqlItems,
    addSqlQuery,
    setActiveTab,
    setAiDrawerOpen,
    activeProject,
    theme
  } = useDevOS();

  const [selectedSqlId, setSelectedSqlId] = useState<string>(
    sqlItems[0]?.id || ''
  );
  const [editorQuery, setEditorQuery] = useState(
    sqlItems[0]?.query || 'SELECT * FROM users LIMIT 10;'
  );
  const [executing, setExecuting] = useState(false);
  const [queryResult, setQueryResult] = useState<any | null>(null);

  const currentItem = sqlItems.find((q) => q.id === selectedSqlId) || sqlItems[0];

  const handleRunQuery = () => {
    setExecuting(true);
    setTimeout(() => {
      setExecuting(false);
      setQueryResult({
        rows: [
          { id: 'usr_101', email: 'alex@devos.io', role: 'owner', created_at: '2026-07-28 10:00:00' },
          { id: 'usr_102', email: 'sarah@devos.io', role: 'admin', created_at: '2026-07-29 11:30:00' },
          { id: 'usr_103', email: 'client@company.com', role: 'member', created_at: '2026-07-30 08:15:00' }
        ],
        executionTimeMs: 14,
        rowCount: 3
      });
    }, 300);
  };

  return (
    <div className="h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden select-none">
      {/* Workbench Header */}
      <div className="p-4 border-b border-devos-border bg-devos-card flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-devos-amber/10 border border-devos-amber/30 text-devos-amber">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-devos-text flex items-center gap-2">
              SQL Workbench & Library
            </h2>
            <p className="text-xs text-devos-muted">
              Execute PostgreSQL / MySQL queries for <span className="text-devos-cyan font-bold">{activeProject?.name}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('er_diagram')}
            className="px-3.5 py-1.5 rounded-lg bg-devos-purple/20 text-devos-purple hover:bg-devos-purple/30 border border-devos-purple/40 text-xs font-semibold flex items-center gap-1.5 shadow-sm"
          >
            <Layers className="w-4 h-4" /> Open DB ER Designer
          </button>
          <button
            onClick={() => setAiDrawerOpen(true)}
            className="px-3.5 py-1.5 rounded-lg bg-devos-surface hover:bg-devos-hover border border-devos-border text-xs text-devos-text flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 text-devos-purple" /> Optimize SQL
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="flex-1 flex overflow-hidden">
        {/* Saved Queries Sidebar */}
        <div className="w-72 border-r border-devos-border bg-devos-card/50 flex flex-col shrink-0">
          <div className="p-3 border-b border-devos-border flex items-center justify-between">
            <span className="text-xs font-bold text-devos-muted uppercase tracking-wider">
              Saved Queries ({sqlItems.length})
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {sqlItems.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedSqlId(item.id);
                  setEditorQuery(item.query);
                  setQueryResult(null);
                }}
                className={`p-3 rounded-xl border transition-all cursor-pointer space-y-1 ${
                  item.id === selectedSqlId
                    ? 'bg-devos-surface border-devos-amber text-devos-text'
                    : 'border-transparent text-devos-muted hover:text-devos-text hover:bg-devos-surface/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-devos-text truncate max-w-[160px]">
                    {item.title}
                  </span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-devos-amber/20 text-devos-amber font-bold">
                    {item.type}
                  </span>
                </div>
                <div className="text-[10px] text-devos-muted font-mono truncate">{item.query}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Editor & Execution Panel */}
        <div className="flex-1 flex flex-col bg-devos-bg overflow-hidden">
          {/* Query Action Bar */}
          <div className="p-3 border-b border-devos-border bg-devos-surface flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold text-devos-amber">PostgreSQL 16</span>
              <span className="text-[10px] text-devos-muted">utf8mb4_unicode_ci</span>
            </div>

            <button
              onClick={handleRunQuery}
              disabled={executing}
              className="px-4 py-1.5 rounded-lg bg-devos-emerald text-white text-xs font-bold hover:bg-devos-emerald/90 flex items-center gap-2 shadow-glow-emerald transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{executing ? 'Executing...' : 'Run Query'}</span>
            </button>
          </div>

          {/* Monaco SQL Editor */}
          <div className="h-64 border-b border-devos-border relative">
            <Editor
              height="100%"
              language="sql"
              theme={theme === 'light' ? 'vs' : 'vs-dark'}
              value={editorQuery}
              onChange={(val) => setEditorQuery(val || '')}
              options={{
                fontSize: 13,
                fontFamily: 'JetBrains Mono, monospace',
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                automaticLayout: true
              }}
            />
          </div>

          {/* Results Tabular View */}
          <div className="flex-1 flex flex-col bg-devos-card/30 overflow-hidden">
            <div className="p-3 border-b border-devos-border bg-devos-surface flex items-center justify-between text-xs font-bold text-devos-text">
              <div className="flex items-center gap-2">
                <Table className="w-4 h-4 text-devos-cyan" /> Execution Results
              </div>

              {queryResult && (
                <div className="flex items-center gap-3 text-[11px] text-devos-muted font-mono font-normal">
                  <span>
                    Rows: <span className="text-devos-emerald font-bold">{queryResult.rowCount}</span>
                  </span>
                  <span>
                    Latency: <span className="text-devos-cyan font-bold">{queryResult.executionTimeMs}ms</span>
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-auto p-4">
              {queryResult ? (
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-devos-border bg-devos-surface text-devos-muted">
                      {Object.keys(queryResult.rows[0]).map((col) => (
                        <th key={col} className="p-2 font-bold uppercase text-[10px]">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-devos-border/40">
                    {queryResult.rows.map((row: any, idx: number) => (
                      <tr key={idx} className="hover:bg-devos-surface/60 transition-colors">
                        {Object.values(row).map((val: any, i: number) => (
                          <td key={i} className="p-2 text-devos-text">
                            {String(val)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-devos-muted">
                  Click "Run Query" to execute SQL statements.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
