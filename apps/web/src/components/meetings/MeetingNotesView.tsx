import React, { useState } from 'react';
import { useDevOS, MeetingNote } from '../../context/DevOSContext';
import {
  Users2,
  Plus,
  CheckSquare,
  Square,
  Video,
  Calendar as CalendarIcon,
  ListTodo
} from 'lucide-react';

export const MeetingNotesView: React.FC = () => {
  const { meetings, addMeetingNote, activeProject } = useDevOS();
  const projectMeetings = meetings.filter((m) => m.projectId === activeProject?.id) || meetings;

  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [agendaInput, setAgendaInput] = useState('');

  const handleCreateMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addMeetingNote({
      title,
      summary,
      agenda: agendaInput.split('\n').filter(Boolean)
    });

    setTitle('');
    setSummary('');
    setAgendaInput('');
    setModalOpen(false);
  };

  return (
    <div className="p-6 space-y-6 h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden select-none">
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-devos-emerald/10 border border-devos-emerald/30 text-devos-emerald">
            <Users2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-devos-text flex items-center gap-2">
              Meeting Notes & Action Items
            </h2>
            <p className="text-xs text-devos-muted">
              Team sync notes for <span className="text-devos-cyan font-bold">{activeProject?.name}</span>
            </p>
          </div>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-3.5 py-1.5 rounded-lg bg-devos-emerald text-white font-bold text-xs hover:bg-devos-emerald/90 transition-all flex items-center gap-1.5 shadow-glow-emerald"
        >
          <Plus className="w-4 h-4" /> New Meeting Note
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 overflow-y-auto pr-1">
        {projectMeetings.map((meet) => (
          <div
            key={meet.id}
            className="bg-devos-card border border-devos-border rounded-xl p-5 space-y-4 shadow-lg hover:border-devos-emerald/50 transition-all"
          >
            <div className="flex items-center justify-between border-b border-devos-border pb-3">
              <div>
                <h3 className="text-sm font-bold text-devos-text">{meet.title}</h3>
                <span className="text-[10px] text-devos-muted font-mono">{meet.date}</span>
              </div>
              {meet.recordingLink && (
                <a
                  href={meet.recordingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-lg bg-devos-surface border border-devos-border text-devos-cyan hover:text-devos-text text-xs flex items-center gap-1.5 font-semibold"
                >
                  <Video className="w-3.5 h-3.5" /> Recording
                </a>
              )}
            </div>

            {/* Agenda */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase text-devos-muted tracking-wider">Agenda</span>
              <ul className="list-disc list-inside text-xs text-devos-muted space-y-0.5 font-mono">
                {meet.agenda.map((ag, idx) => (
                  <li key={idx}>{ag}</li>
                ))}
              </ul>
            </div>

            {/* Summary */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase text-devos-muted tracking-wider">Summary</span>
              <p className="text-xs text-devos-text leading-relaxed">{meet.summary}</p>
            </div>

            {/* Action Items */}
            <div className="space-y-1 pt-2 border-t border-devos-border/50">
              <span className="text-[10px] font-bold uppercase text-devos-emerald tracking-wider flex items-center gap-1">
                <ListTodo className="w-3 h-3" /> Action Items
              </span>
              <div className="space-y-1">
                {meet.actionItems.map((ai) => (
                  <div key={ai.id} className="flex items-center gap-2 text-xs text-devos-muted">
                    {ai.done ? (
                      <CheckSquare className="w-3.5 h-3.5 text-devos-emerald" />
                    ) : (
                      <Square className="w-3.5 h-3.5 text-devos-border" />
                    )}
                    <span className={ai.done ? 'line-through opacity-60' : 'text-devos-text'}>
                      {ai.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-devos-card border border-devos-border rounded-xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-devos-text flex items-center gap-2">
              <Plus className="w-5 h-5 text-devos-emerald" /> Create Meeting Note
            </h3>
            <form onSubmit={handleCreateMeeting} className="space-y-3">
              <div>
                <label className="text-xs text-devos-muted block mb-1">Meeting Title</label>
                <input
                  type="text"
                  placeholder="e.g. Architecture Alignment Sync"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                  autoFocus
                />
              </div>

              <div>
                <label className="text-xs text-devos-muted block mb-1">Agenda Items (One per line)</label>
                <textarea
                  rows={3}
                  placeholder="Item 1&#10;Item 2"
                  value={agendaInput}
                  onChange={(e) => setAgendaInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs font-mono"
                />
              </div>

              <div>
                <label className="text-xs text-devos-muted block mb-1">Meeting Summary</label>
                <textarea
                  rows={3}
                  placeholder="Key decisions made..."
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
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
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-devos-emerald text-white hover:bg-devos-emerald/90"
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
