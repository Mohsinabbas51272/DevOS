import React, { useState } from 'react';
import { useDevOS, SnippetLanguage, CodeSnippet } from '../../context/DevOSContext';
import Editor from '@monaco-editor/react';
import {
  Code2,
  Plus,
  Star,
  Copy,
  Check,
  Search,
  Tag,
  Sparkles,
  Terminal,
  Trash2
} from 'lucide-react';

export const SnippetsView: React.FC = () => {
  const {
    snippets,
    addSnippet,
    toggleSnippetFavorite,
    activeProject,
    setAiDrawerOpen,
    theme
  } = useDevOS();

  const projectSnippets = snippets.filter((s) => s.projectId === activeProject?.id) || snippets;
  const [selectedSnippetId, setSelectedSnippetId] = useState<string>(
    projectSnippets[0]?.id || snippets[0]?.id || ''
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [language, setLanguage] = useState<SnippetLanguage>('ts');
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');

  const currentSnippet = snippets.find((s) => s.id === selectedSnippetId) || snippets[0];

  const handleCopyCode = () => {
    if (!currentSnippet) return;
    navigator.clipboard.writeText(currentSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleCreateSnippet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addSnippet({
      title,
      language,
      code: code || '// Write code snippet here\n',
      description
    });

    setTitle('');
    setCode('');
    setDescription('');
    setModalOpen(false);
  };

  const getMonacoLanguage = (lang: SnippetLanguage): string => {
    switch (lang) {
      case 'js':
      case 'ts':
      case 'react':
        return 'typescript';
      case 'sql':
        return 'sql';
      case 'python':
        return 'python';
      case 'bash':
        return 'shell';
      case 'html':
        return 'html';
      case 'css':
        return 'css';
      default:
        return 'javascript';
    }
  };

  const filteredSnippets = projectSnippets.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden select-none">
      {/* Top Header */}
      <div className="p-4 border-b border-devos-border bg-devos-card flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-devos-cyan/10 border border-devos-cyan/30 text-devos-cyan">
            <Code2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-devos-text flex items-center gap-2">
              Monaco Code Snippets Workbench
            </h2>
            <p className="text-xs text-devos-muted">
              Syntax-highlighted code library for <span className="text-devos-cyan font-bold">{activeProject?.name}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setAiDrawerOpen(true)}
            className="px-3 py-1.5 rounded-lg bg-devos-purple/20 text-devos-purple hover:bg-devos-purple/30 border border-devos-purple/40 text-xs font-semibold flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" /> Explain Code with Groq AI
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="px-3.5 py-1.5 rounded-lg bg-devos-cyan text-black font-bold text-xs hover:bg-devos-cyan/90 transition-all flex items-center gap-1.5 shadow-glow-cyan"
          >
            <Plus className="w-4 h-4" /> New Snippet
          </button>
        </div>
      </div>

      {/* Main Workbench Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Snippets Selector List */}
        <div className="w-80 border-r border-devos-border bg-devos-card/50 flex flex-col shrink-0">
          <div className="p-3 border-b border-devos-border">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-devos-muted absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search snippets or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-lg glass-input text-xs w-full"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredSnippets.map((snip) => {
              const isSelected = snip.id === currentSnippet?.id;

              return (
                <div
                  key={snip.id}
                  onClick={() => setSelectedSnippetId(snip.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'bg-devos-surface border-devos-cyan text-devos-text shadow-md'
                      : 'border-transparent text-devos-muted hover:text-devos-text hover:bg-devos-surface/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-devos-text truncate max-w-[170px]">
                      {snip.title}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSnippetFavorite(snip.id);
                      }}
                      className="p-1 text-devos-muted hover:text-devos-amber"
                    >
                      <Star
                        className={`w-3.5 h-3.5 ${
                          snip.isFavorite ? 'text-devos-amber fill-current' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <p className="text-[10px] text-devos-muted truncate">{snip.description}</p>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-devos-cyan/15 text-devos-cyan font-bold border border-devos-cyan/30">
                      {snip.language}
                    </span>
                    <span className="text-[9px] text-devos-muted font-mono">
                      {new Date(snip.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Monaco Editor Section */}
        {currentSnippet ? (
          <div className="flex-1 flex flex-col bg-devos-bg">
            {/* Editor Action Bar */}
            <div className="p-3 border-b border-devos-border bg-devos-surface flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-devos-text">{currentSnippet.title}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-devos-surface border border-devos-border text-devos-cyan font-bold">
                  {currentSnippet.language.toUpperCase()}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyCode}
                  className="px-3 py-1 rounded-lg bg-devos-card hover:bg-devos-hover border border-devos-border text-xs text-devos-text flex items-center gap-1.5 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-devos-emerald" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-devos-muted" /> Copy Code
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Monaco Editor Component */}
            <div className="flex-1 overflow-hidden relative">
              <Editor
                height="100%"
                language={getMonacoLanguage(currentSnippet.language)}
                theme={theme === 'light' ? 'vs' : 'vs-dark'}
                value={currentSnippet.code}
                options={{
                  fontSize: 13,
                  fontFamily: 'JetBrains Mono, monospace',
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  padding: { top: 12, bottom: 12 }
                }}
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-devos-muted text-xs">
            No snippets found. Click "New Snippet" to create one.
          </div>
        )}
      </div>

      {/* Add Snippet Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-devos-card border border-devos-border rounded-xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-devos-text flex items-center gap-2">
              <Plus className="w-5 h-5 text-devos-cyan" /> Add Code Snippet
            </h3>
            <form onSubmit={handleCreateSnippet} className="space-y-3">
              <div>
                <label className="text-xs text-devos-muted block mb-1">Title</label>
                <input
                  type="text"
                  placeholder="e.g. Prisma Client Global Singleton"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-devos-muted block mb-1">Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as SnippetLanguage)}
                    className="w-full px-3 py-2 rounded-lg glass-input text-xs text-devos-text"
                  >
                    <option value="ts">TypeScript</option>
                    <option value="js">JavaScript</option>
                    <option value="react">React JSX/TSX</option>
                    <option value="sql">SQL</option>
                    <option value="python">Python</option>
                    <option value="bash">Bash</option>
                    <option value="html">HTML</option>
                    <option value="css">CSS</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-devos-muted block mb-1">Description</label>
                  <input
                    type="text"
                    placeholder="Short description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-devos-muted block mb-1">Code</label>
                <textarea
                  rows={6}
                  placeholder="// Paste your code here..."
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-devos-muted hover:text-devos-text"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-devos-cyan text-black hover:bg-devos-cyan/90"
                >
                  Save Snippet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
