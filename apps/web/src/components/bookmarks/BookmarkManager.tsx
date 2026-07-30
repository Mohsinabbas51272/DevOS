import React, { useState } from 'react';
import { useDevOS, BookmarkItem } from '../../context/DevOSContext';
import {
  Bookmark,
  Plus,
  ExternalLink,
  Github,
  Youtube,
  BookOpen,
  HelpCircle,
  FileText,
  Search
} from 'lucide-react';

export const BookmarkManager: React.FC = () => {
  const { bookmarks, addBookmark, activeProject } = useDevOS();
  const projectBookmarks = bookmarks.filter((b) => b.projectId === activeProject?.id) || bookmarks;

  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState<BookmarkItem['category']>('github');
  const [tagsInput, setTagsInput] = useState('');

  const handleCreateBookmark = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    addBookmark({
      title,
      url,
      category,
      tags: tagsInput.split(',').map((t) => t.trim()).filter(Boolean)
    });

    setTitle('');
    setUrl('');
    setTagsInput('');
    setModalOpen(false);
  };

  const getCategoryIcon = (cat: BookmarkItem['category']) => {
    switch (cat) {
      case 'github':
        return <Github className="w-4 h-4 text-devos-text" />;
      case 'youtube':
        return <Youtube className="w-4 h-4 text-devos-rose" />;
      case 'docs':
        return <BookOpen className="w-4 h-4 text-devos-cyan" />;
      case 'stackoverflow':
        return <HelpCircle className="w-4 h-4 text-devos-amber" />;
      default:
        return <FileText className="w-4 h-4 text-devos-accent" />;
    }
  };

  const filteredBookmarks = projectBookmarks.filter((b) =>
    b.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden select-none">
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-devos-accent/10 border border-devos-accent/30 text-devos-accent">
            <Bookmark className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-devos-text flex items-center gap-2">
              Bookmark & Reference Manager
            </h2>
            <p className="text-xs text-devos-muted">
              Saved developer links for <span className="text-devos-cyan font-bold">{activeProject?.name}</span>
            </p>
          </div>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-3.5 py-1.5 rounded-lg bg-devos-accent text-white font-bold text-xs hover:bg-devos-accent/90 transition-all flex items-center gap-1.5 shadow-glow"
        >
          <Plus className="w-4 h-4" /> Add Bookmark
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 flex-1 overflow-y-auto pr-1">
        {filteredBookmarks.map((bm) => (
          <a
            key={bm.id}
            href={bm.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-devos-card border border-devos-border rounded-xl p-4 space-y-3 shadow-lg hover:border-devos-accent/50 transition-all group flex flex-col justify-between"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-devos-surface border border-devos-border">
                  {getCategoryIcon(bm.category)}
                </div>
                <div className="truncate max-w-[170px]">
                  <h4 className="text-xs font-bold text-devos-text truncate group-hover:text-devos-accent transition-colors">
                    {bm.title}
                  </h4>
                  <span className="text-[10px] text-devos-muted truncate block">{bm.url}</span>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-devos-muted group-hover:text-devos-accent transition-colors shrink-0" />
            </div>

            <div className="flex items-center gap-1 text-[10px] text-devos-muted pt-2 border-t border-devos-border/40">
              {bm.tags.map((t) => (
                <span key={t} className="px-1.5 py-0.5 rounded bg-devos-surface border border-devos-border font-mono">
                  #{t}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-devos-card border border-devos-border rounded-xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-devos-text flex items-center gap-2">
              <Plus className="w-5 h-5 text-devos-accent" /> Add Reference Bookmark
            </h3>
            <form onSubmit={handleCreateBookmark} className="space-y-3">
              <div>
                <label className="text-xs text-devos-muted block mb-1">Title</label>
                <input
                  type="text"
                  placeholder="e.g. Next.js 15 Server Actions Guide"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                  autoFocus
                />
              </div>

              <div>
                <label className="text-xs text-devos-muted block mb-1">URL</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs font-mono"
                />
              </div>

              <div>
                <label className="text-xs text-devos-muted block mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs text-devos-text"
                >
                  <option value="github">GitHub Repository</option>
                  <option value="docs">Documentation</option>
                  <option value="stackoverflow">StackOverflow</option>
                  <option value="youtube">YouTube Video</option>
                  <option value="article">Technical Article</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-devos-muted block mb-1">Tags (Comma separated)</label>
                <input
                  type="text"
                  placeholder="React, Next, Docs"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs"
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
                  Save Bookmark
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
