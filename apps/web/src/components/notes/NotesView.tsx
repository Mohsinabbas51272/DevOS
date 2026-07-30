import React, { useState } from 'react';
import { useDevOS, Note } from '../../context/DevOSContext';
import {
  FileText,
  Plus,
  Pin,
  Tag,
  Search,
  Folder,
  Download,
  Share2,
  Edit3
} from 'lucide-react';

export const NotesView: React.FC = () => {
  const { notes, addNote, folders, activeProject } = useDevOS();
  const projectNotes = notes.filter((n) => n.projectId === activeProject?.id) || notes;

  const [selectedNoteId, setSelectedNoteId] = useState<string>(
    projectNotes[0]?.id || notes[0]?.id || ''
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagsInput, setTagsInput] = useState('');

  const currentNote = notes.find((n) => n.id === selectedNoteId) || notes[0];

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addNote({
      title,
      content: content || `# ${title}\n\nStart writing notes here...`,
      tags: tagsInput.split(',').map((t) => t.trim()).filter(Boolean)
    });

    setTitle('');
    setContent('');
    setTagsInput('');
    setModalOpen(false);
  };

  const filteredNotes = projectNotes.filter(
    (n) =>
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden select-none">
      {/* Top Header */}
      <div className="p-4 border-b border-devos-border bg-devos-card flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-devos-accent/10 border border-devos-accent/30 text-devos-accent">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-devos-text flex items-center gap-2">
              Project Notes & Knowledge Wiki
            </h2>
            <p className="text-xs text-devos-muted">
              Markdown documentation for <span className="text-devos-cyan font-bold">{activeProject?.name}</span>
            </p>
          </div>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-3.5 py-1.5 rounded-lg bg-devos-accent text-white font-semibold text-xs hover:bg-devos-accent/90 transition-all flex items-center gap-1.5 shadow-glow"
        >
          <Plus className="w-4 h-4" /> New Note
        </button>
      </div>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Notes List */}
        <div className="w-80 border-r border-devos-border bg-devos-card/50 flex flex-col shrink-0">
          <div className="p-3 border-b border-devos-border">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-devos-muted absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search wiki notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-lg glass-input text-xs w-full"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredNotes.map((note) => {
              const isSelected = note.id === currentNote?.id;

              return (
                <div
                  key={note.id}
                  onClick={() => setSelectedNoteId(note.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'bg-devos-surface border-devos-accent text-devos-text shadow-md'
                      : 'border-transparent text-devos-muted hover:text-devos-text hover:bg-devos-surface/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-devos-text truncate max-w-[180px]">
                      {note.title}
                    </span>
                    {note.isPinned && (
                      <Pin className="w-3 h-3 text-devos-accent fill-current shrink-0" />
                    )}
                  </div>

                  <div className="flex items-center gap-1 text-[10px] text-devos-muted">
                    {note.tags.map((t) => (
                      <span key={t} className="px-1.5 py-0.5 rounded bg-devos-surface border border-devos-border font-mono">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Note Preview / Editor */}
        {currentNote ? (
          <div className="flex-1 flex flex-col bg-devos-bg overflow-hidden p-6 space-y-4 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-devos-border pb-4">
              <div>
                <h1 className="text-2xl font-extrabold text-devos-text">{currentNote.title}</h1>
                <div className="flex items-center gap-2 text-xs text-devos-muted mt-1">
                  <span>Updated {new Date(currentNote.updatedAt).toLocaleString()}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    {currentNote.tags.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded bg-devos-surface text-devos-accent border border-devos-accent/30 font-mono text-[10px]">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button className="px-3 py-1.5 rounded-lg bg-devos-surface hover:bg-devos-hover border border-devos-border text-xs text-devos-text flex items-center gap-1.5 font-medium">
                  <Download className="w-3.5 h-3.5 text-devos-cyan" /> Export PDF
                </button>
              </div>
            </div>

            {/* Note Markdown Content Body */}
            <div className="prose max-w-none text-xs leading-relaxed font-mono bg-devos-card p-6 rounded-xl border border-devos-border whitespace-pre-wrap text-devos-text shadow-sm">
              {currentNote.content}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-xs text-devos-muted">
            No notes found. Create a new note to start documenting.
          </div>
        )}
      </div>

      {/* Add Note Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-devos-card border border-devos-border rounded-xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-devos-text flex items-center gap-2">
              <Plus className="w-5 h-5 text-devos-accent" /> Create Wiki Note
            </h3>
            <form onSubmit={handleCreateNote} className="space-y-3">
              <div>
                <label className="text-xs text-devos-muted block mb-1">Note Title</label>
                <input
                  type="text"
                  placeholder="e.g. Microservices Deployment Blueprint"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                  autoFocus
                />
              </div>

              <div>
                <label className="text-xs text-devos-muted block mb-1">Tags (Comma separated)</label>
                <input
                  type="text"
                  placeholder="Architecture, DevOps, Spec"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                />
              </div>

              <div>
                <label className="text-xs text-devos-muted block mb-1">Markdown Content</label>
                <textarea
                  rows={6}
                  placeholder="# Note Title&#10;&#10;Write markdown documentation..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-3.5 py-1.5 rounded-lg text-xs text-devos-muted hover:text-devos-text"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-devos-accent text-white hover:bg-devos-accent/90"
                >
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
