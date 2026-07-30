import React, { useState } from 'react';
import { useDevOS, DbTableSchema } from '../../context/DevOSContext';
import {
  Layers,
  Plus,
  Key,
  Database,
  Download,
  ArrowLeft,
  FileCode,
  Check
} from 'lucide-react';

export const ErDiagramVisualizer: React.FC = () => {
  const { dbTables, addDbTable, setActiveTab, activeProject } = useDevOS();
  const [sqlModalOpen, setSqlModalOpen] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);
  const [addTableModalOpen, setAddTableModalOpen] = useState(false);

  // Form State
  const [newTableName, setNewTableName] = useState('');
  const [newTableDesc, setNewTableDesc] = useState('');

  const handleGenerateSql = () => {
    return dbTables
      .map((t) => {
        const cols = t.columns
          .map((c) => {
            let colStr = `  ${c.name} ${c.type}`;
            if (c.isPk) colStr += ' PRIMARY KEY';
            if (!c.nullable && !c.isPk) colStr += ' NOT NULL';
            return colStr;
          })
          .join(',\n');
        return `CREATE TABLE ${t.tableName} (\n${cols}\n);`;
      })
      .join('\n\n');
  };

  const handleCopySql = () => {
    navigator.clipboard.writeText(handleGenerateSql());
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 1500);
  };

  const handleAddTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTableName.trim()) return;

    const newTable: DbTableSchema = {
      tableName: newTableName.toLowerCase().replace(/\s+/g, '_'),
      description: newTableDesc || 'Custom schema table',
      columns: [
        { name: 'id', type: 'UUID', isPk: true },
        { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false }
      ],
      relations: [],
      posX: Math.floor(Math.random() * 400) + 40,
      posY: Math.floor(Math.random() * 300) + 40
    };

    addDbTable(newTable);
    setNewTableName('');
    setNewTableDesc('');
    setAddTableModalOpen(false);
  };

  return (
    <div className="h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden select-none bg-devos-bg">
      {/* Top Controls */}
      <div className="p-4 border-b border-devos-border bg-devos-card flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('sql')}
            className="p-1.5 rounded-lg bg-devos-surface hover:bg-devos-hover border border-devos-border text-devos-muted hover:text-devos-text transition-colors"
            title="Back to SQL Workbench"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-base font-bold text-devos-text flex items-center gap-2">
              Interactive ER Diagram Database Designer
            </h2>
            <p className="text-xs text-devos-muted">
              Visualizing schema relations for <span className="text-devos-cyan font-bold">{activeProject?.name}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setAddTableModalOpen(true)}
            className="px-3.5 py-1.5 rounded-lg bg-devos-purple text-white font-semibold text-xs hover:bg-devos-purple/90 transition-all flex items-center gap-1.5 shadow-glow"
          >
            <Plus className="w-4 h-4" /> Add Table
          </button>
          <button
            onClick={() => setSqlModalOpen(true)}
            className="px-3.5 py-1.5 rounded-lg bg-devos-surface hover:bg-devos-hover border border-devos-border text-xs text-devos-text font-semibold flex items-center gap-1.5"
          >
            <FileCode className="w-4 h-4 text-devos-cyan" /> Export DDL SQL
          </button>
        </div>
      </div>

      {/* Visual Canvas Area */}
      <div className="flex-1 relative overflow-auto p-8 bg-[radial-gradient(var(--devos-border)_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl">
          {dbTables.map((table) => (
            <div
              key={table.tableName}
              className="bg-devos-card border-2 border-devos-border hover:border-devos-purple rounded-xl shadow-2xl overflow-hidden transition-all group"
            >
              {/* Table Header */}
              <div className="p-3 bg-devos-surface border-b border-devos-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-devos-purple" />
                  <span className="text-xs font-extrabold text-devos-text font-mono">{table.tableName}</span>
                </div>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-devos-surface border border-devos-border text-devos-muted font-bold">
                  {table.columns.length} cols
                </span>
              </div>

              {table.description && (
                <div className="px-3 py-1.5 text-[10px] text-devos-muted border-b border-devos-border/40 bg-devos-surface/40">
                  {table.description}
                </div>
              )}

              {/* Columns List */}
              <div className="p-2 space-y-1 font-mono text-xs divide-y divide-devos-border/30">
                {table.columns.map((col) => (
                  <div
                    key={col.name}
                    className="pt-1 flex items-center justify-between text-[11px] px-1"
                  >
                    <div className="flex items-center gap-2">
                      {col.isPk ? (
                        <span className="px-1 py-0.5 rounded bg-devos-amber/20 text-devos-amber text-[8px] font-bold flex items-center gap-0.5">
                          <Key className="w-2.5 h-2.5" /> PK
                        </span>
                      ) : col.isFk ? (
                        <span className="px-1 py-0.5 rounded bg-devos-cyan/20 text-devos-cyan text-[8px] font-bold">
                          FK
                        </span>
                      ) : (
                        <span className="w-4" />
                      )}
                      <span className={`font-semibold ${col.isPk ? 'text-devos-amber' : 'text-devos-text'}`}>
                        {col.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[10px] text-devos-muted">
                      <span>{col.type}</span>
                      {col.nullable && <span className="text-[8px] text-devos-muted/60">NULL</span>}
                    </div>
                  </div>
                ))}
              </div>

              {/* Relations Badge Footer */}
              {table.relations && table.relations.length > 0 && (
                <div className="p-2 bg-devos-surface/40 border-t border-devos-border/40 text-[9px] text-devos-muted space-y-1">
                  {table.relations.map((rel, idx) => (
                    <div key={idx} className="flex items-center gap-1">
                      <span className="text-devos-cyan font-bold">↳ {rel.type}</span>
                      <span>{rel.targetTable}.{rel.targetColumn}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* SQL DDL Modal */}
      {sqlModalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-devos-card border border-devos-border rounded-xl w-full max-w-xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-devos-text flex items-center gap-2">
                <FileCode className="w-5 h-5 text-devos-cyan" /> DDL SQL Schema Statement
              </h3>
              <button
                onClick={handleCopySql}
                className="px-3 py-1 rounded-lg bg-devos-surface hover:bg-devos-hover border border-devos-border text-xs text-devos-text flex items-center gap-1.5 font-medium"
              >
                {copiedSql ? <Check className="w-3.5 h-3.5 text-devos-emerald" /> : <Download className="w-3.5 h-3.5" />}
                {copiedSql ? 'Copied!' : 'Copy SQL'}
              </button>
            </div>

            <pre className="p-4 rounded-lg bg-devos-bg border border-devos-border font-mono text-xs text-devos-cyan overflow-x-auto max-h-72">
              {handleGenerateSql()}
            </pre>

            <div className="flex justify-end">
              <button
                onClick={() => setSqlModalOpen(false)}
                className="px-4 py-1.5 rounded-lg text-xs bg-devos-surface text-devos-text hover:bg-devos-hover border border-devos-border"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Table Modal */}
      {addTableModalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-devos-card border border-devos-border rounded-xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-devos-text flex items-center gap-2">
              <Plus className="w-5 h-5 text-devos-purple" /> Add Schema Table
            </h3>
            <form onSubmit={handleAddTable} className="space-y-3">
              <div>
                <label className="text-xs text-devos-muted block mb-1">Table Name</label>
                <input
                  type="text"
                  placeholder="e.g. audit_logs"
                  value={newTableName}
                  onChange={(e) => setNewTableName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                  autoFocus
                />
              </div>
              <div>
                <label className="text-xs text-devos-muted block mb-1">Description</label>
                <input
                  type="text"
                  placeholder="Table description..."
                  value={newTableDesc}
                  onChange={(e) => setNewTableDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddTableModalOpen(false)}
                  className="px-3.5 py-1.5 rounded-lg text-xs text-devos-muted hover:text-devos-text"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-devos-purple text-white hover:bg-devos-purple/90"
                >
                  Create Table
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
