import React, { useState } from 'react';
import { useDevOS, FileItem } from '../../context/DevOSContext';
import {
  FolderGit2,
  Upload,
  FileText,
  Image as ImageIcon,
  FileArchive,
  Film,
  Code2,
  Search,
  Plus,
  Eye,
  Trash2
} from 'lucide-react';

export const FileManager: React.FC = () => {
  const { files, addFile, activeProject } = useDevOS();
  const projectFiles = files.filter((f) => f.projectId === activeProject?.id) || files;

  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Form State
  const [filename, setFilename] = useState('');
  const [category, setCategory] = useState<FileItem['category']>('image');
  const [url, setUrl] = useState('');

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!filename.trim()) return;

    addFile({
      filename,
      category,
      url: url || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      fileSizeBytes: Math.floor(Math.random() * 2000000) + 100000
    });

    setFilename('');
    setUrl('');
    setModalOpen(false);
  };

  const getFileIcon = (cat: FileItem['category']) => {
    switch (cat) {
      case 'image':
        return <ImageIcon className="w-5 h-5 text-devos-cyan" />;
      case 'pdf':
        return <FileText className="w-5 h-5 text-devos-rose" />;
      case 'zip':
        return <FileArchive className="w-5 h-5 text-devos-amber" />;
      case 'video':
        return <Film className="w-5 h-5 text-devos-purple" />;
      default:
        return <Code2 className="w-5 h-5 text-devos-emerald" />;
    }
  };

  const filteredFiles = projectFiles.filter((f) =>
    f.filename.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden select-none">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-devos-purple/10 border border-devos-purple/30 text-devos-purple">
            <FolderGit2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-devos-text flex items-center gap-2">
              Workspace File & Asset Manager
            </h2>
            <p className="text-xs text-devos-muted">
              Assets and documents for <span className="text-devos-cyan font-bold">{activeProject?.name}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-devos-muted absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-lg glass-input text-xs w-48"
            />
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="px-3.5 py-1.5 rounded-lg bg-devos-purple text-white font-bold text-xs hover:bg-devos-purple/90 transition-all flex items-center gap-1.5 shadow-glow"
          >
            <Upload className="w-4 h-4" /> Upload File
          </button>
        </div>
      </div>

      {/* Grid of File Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 flex-1 overflow-y-auto pr-1">
        {filteredFiles.map((file) => (
          <div
            key={file.id}
            className="bg-devos-card border border-devos-border rounded-xl p-4 space-y-3 shadow-lg hover:border-devos-purple/50 transition-all group flex flex-col justify-between"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-devos-surface border border-devos-border">
                  {getFileIcon(file.category)}
                </div>
                <div className="truncate max-w-[140px]">
                  <h4 className="text-xs font-bold text-devos-text truncate">{file.filename}</h4>
                  <span className="text-[10px] text-devos-muted font-mono">
                    {(file.fileSizeBytes / (1024 * 1024)).toFixed(2)} MB
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-devos-border/40 text-[10px] text-devos-muted font-mono">
              <span className="uppercase">{file.category}</span>
              <button
                onClick={() => setPreviewUrl(file.url)}
                className="p-1 rounded hover:bg-devos-hover text-devos-muted hover:text-devos-text"
                title="Preview"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upload File Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-devos-card border border-devos-border rounded-xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-devos-text flex items-center gap-2">
              <Upload className="w-5 h-5 text-devos-purple" /> Upload File Asset
            </h3>
            <form onSubmit={handleUpload} className="space-y-3">
              <div>
                <label className="text-xs text-devos-muted block mb-1">Filename</label>
                <input
                  type="text"
                  placeholder="e.g. system_architecture_spec.pdf"
                  value={filename}
                  onChange={(e) => setFilename(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                  autoFocus
                />
              </div>

              <div>
                <label className="text-xs text-devos-muted block mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs text-devos-text"
                >
                  <option value="image">Image Asset</option>
                  <option value="pdf">PDF Document</option>
                  <option value="zip">ZIP Archive</option>
                  <option value="video">Video Recording</option>
                  <option value="code">Code File</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-devos-muted block mb-1">Asset URL (Optional)</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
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
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-devos-purple text-white hover:bg-devos-purple/90"
                >
                  Upload File
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Image Preview Modal */}
      {previewUrl && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-6">
          <div className="bg-devos-card border border-devos-border rounded-xl p-4 max-w-3xl max-h-[80vh] flex flex-col items-center space-y-4">
            <img src={previewUrl} alt="Preview" className="max-h-[60vh] object-contain rounded-lg" />
            <button
              onClick={() => setPreviewUrl(null)}
              className="px-4 py-1.5 rounded-lg bg-devos-surface text-devos-text text-xs hover:bg-devos-hover border border-devos-border font-semibold"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
