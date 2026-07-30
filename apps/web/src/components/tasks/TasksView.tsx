import React, { useState } from 'react';
import { useDevOS, TaskStatus, TaskPriority } from '../../context/DevOSContext';
import {
  Kanban,
  Calendar as CalendarIcon,
  Plus,
  CheckSquare,
  Clock,
  AlertCircle,
  Tag,
  Search,
  User,
  ListFilter
} from 'lucide-react';

export const TasksView: React.FC = () => {
  const {
    tasks,
    addTask,
    updateTaskStatus,
    toggleSubtask,
    activeProject
  } = useDevOS();

  const [viewMode, setViewMode] = useState<'kanban' | 'calendar'>('kanban');
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [modalOpen, setModalOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('high');
  const [dueDate, setDueDate] = useState('');
  const [subtasksInput, setSubtasksInput] = useState('');

  const columns: { id: TaskStatus; title: string; color: string }[] = [
    { id: 'todo', title: 'To Do', color: '#9CA3AF' },
    { id: 'in_progress', title: 'In Progress', color: '#00E5FF' },
    { id: 'review', title: 'In Review', color: '#F59E0B' },
    { id: 'done', title: 'Done', color: '#10B981' }
  ];

  const filteredTasks = tasks.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = priorityFilter === 'all' || t.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const subtasksList = subtasksInput
      .split('\n')
      .filter((s) => s.trim())
      .map((s, idx) => ({ id: `st-${Date.now()}-${idx}`, title: s.trim(), completed: false }));

    addTask({
      title,
      description,
      priority,
      dueDate,
      subtasks: subtasksList
    });

    setTitle('');
    setDescription('');
    setSubtasksInput('');
    setModalOpen(false);
  };

  const getPriorityBadge = (p: TaskPriority) => {
    switch (p) {
      case 'urgent':
        return <span className="px-1.5 py-0.5 rounded bg-devos-rose/20 text-devos-rose text-[9px] font-extrabold uppercase border border-devos-rose/30">Urgent</span>;
      case 'high':
        return <span className="px-1.5 py-0.5 rounded bg-devos-amber/20 text-devos-amber text-[9px] font-extrabold uppercase border border-devos-amber/30">High</span>;
      case 'medium':
        return <span className="px-1.5 py-0.5 rounded bg-devos-accent/20 text-devos-accent text-[9px] font-extrabold uppercase border border-devos-accent/30">Medium</span>;
      default:
        return <span className="px-1.5 py-0.5 rounded bg-devos-surface text-devos-muted text-[9px] font-extrabold uppercase border border-devos-border">Low</span>;
    }
  };

  // Calendar dates generation (e.g. 1 to 31)
  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="p-6 space-y-6 h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden">
      {/* Header Controls */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-xl font-bold text-devos-text flex items-center gap-2">
            <Kanban className="w-5 h-5 text-devos-emerald" /> Project Tasks & Calendar
          </h2>
          <p className="text-xs text-devos-muted">
            Task board and deadlines for <span className="text-devos-cyan font-bold">{activeProject?.name}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Toggle (Kanban / Calendar) */}
          <div className="flex items-center p-1 rounded-lg bg-devos-surface border border-devos-border">
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'kanban'
                  ? 'bg-devos-accent text-white shadow-sm'
                  : 'text-devos-muted hover:text-devos-text'
              }`}
            >
              <Kanban className="w-3.5 h-3.5" /> Kanban Board
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`px-3 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
                viewMode === 'calendar'
                  ? 'bg-devos-accent text-white shadow-sm'
                  : 'text-devos-muted hover:text-devos-text'
              }`}
            >
              <CalendarIcon className="w-3.5 h-3.5" /> Calendar View
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-devos-muted absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Filter tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-lg glass-input text-xs w-44"
            />
          </div>

          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-3 py-1.5 rounded-lg glass-input text-xs text-devos-text"
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          {/* Add Task Trigger */}
          <button
            onClick={() => setModalOpen(true)}
            className="px-3.5 py-1.5 rounded-lg bg-devos-emerald text-white text-xs font-semibold hover:bg-devos-emerald/90 transition-all flex items-center gap-1.5 shadow-glow-emerald"
          >
            <Plus className="w-4 h-4" /> Add Task
          </button>
        </div>
      </div>

      {/* Main View Mode */}
      {viewMode === 'kanban' ? (
        /* Kanban Board Columns */
        <div className="grid grid-cols-4 gap-4 flex-1 overflow-hidden pb-2">
          {columns.map((col) => {
            const colTasks = filteredTasks.filter((t) => t.status === col.id);

            return (
              <div
                key={col.id}
                className="bg-devos-card border border-devos-border rounded-xl p-3 flex flex-col overflow-hidden shadow-sm"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 border-b border-devos-border mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col.color }} />
                    <span className="text-xs font-bold text-devos-text tracking-wide">{col.title}</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-devos-surface text-devos-muted font-bold">
                    {colTasks.length}
                  </span>
                </div>

                {/* Cards List */}
                <div className="space-y-3 overflow-y-auto flex-1 pr-1">
                  {colTasks.map((t) => {
                    const completedSubtasks = t.subtasks.filter((st) => st.completed).length;

                    return (
                      <div
                        key={t.id}
                        className="p-3.5 rounded-xl bg-devos-surface border border-devos-border hover:border-devos-accent/60 transition-all space-y-2.5 shadow-md group"
                      >
                        <div className="flex items-start justify-between">
                          <span className="text-xs font-semibold text-devos-text leading-snug group-hover:text-devos-accent transition-colors">
                            {t.title}
                          </span>
                          {getPriorityBadge(t.priority)}
                        </div>

                        {t.description && (
                          <p className="text-[11px] text-devos-muted line-clamp-2">{t.description}</p>
                        )}

                        {/* Subtasks Checklist */}
                        {t.subtasks.length > 0 && (
                          <div className="space-y-1 pt-1 border-t border-devos-border/50">
                            <div className="flex items-center justify-between text-[10px] text-devos-muted mb-1">
                              <span>Subtasks</span>
                              <span className="font-mono">{completedSubtasks} / {t.subtasks.length}</span>
                            </div>
                            {t.subtasks.map((st) => (
                              <button
                                key={st.id}
                                onClick={() => toggleSubtask(t.id, st.id)}
                                className="w-full flex items-center gap-2 text-[11px] text-left text-devos-muted hover:text-devos-text"
                              >
                                <div
                                  className={`w-3 h-3 rounded border flex items-center justify-center ${
                                    st.completed ? 'bg-devos-accent border-devos-accent text-white' : 'border-devos-border'
                                  }`}
                                >
                                  {st.completed && <CheckSquare className="w-2.5 h-2.5" />}
                                </div>
                                <span className={st.completed ? 'line-through opacity-60' : ''}>
                                  {st.title}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Card Footer: Status Shift & Assignee */}
                        <div className="flex items-center justify-between pt-2 border-t border-devos-border/40 text-[10px] text-devos-muted">
                          <div className="flex items-center gap-1.5">
                            <User className="w-3 h-3 text-devos-accent" />
                            <span>{t.assignee || 'Alex'}</span>
                          </div>

                          {/* Status Move Controls */}
                          <select
                            value={t.status}
                            onChange={(e) => updateTaskStatus(t.id, e.target.value as TaskStatus)}
                            className="bg-devos-card border border-devos-border rounded px-1.5 py-0.5 text-[9px] text-devos-muted"
                          >
                            <option value="todo">To Do</option>
                            <option value="in_progress">In Progress</option>
                            <option value="review">In Review</option>
                            <option value="done">Done</option>
                          </select>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Calendar Month Grid View */
        <div className="bg-devos-card border border-devos-border rounded-xl p-4 flex-1 flex flex-col overflow-hidden shadow-lg">
          <div className="flex items-center justify-between pb-3 border-b border-devos-border mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-devos-muted font-mono">
              July 2026 Task Deadlines & Milestones
            </h3>
          </div>

          <div className="grid grid-cols-7 gap-2 flex-1 overflow-y-auto font-mono text-xs">
            {daysInMonth.map((day) => {
              const dayStr = `2026-07-${day.toString().padStart(2, '0')}`;
              const dayTasks = filteredTasks.filter((t) => t.dueDate === dayStr);

              return (
                <div
                  key={day}
                  className="p-2 rounded-lg bg-devos-surface border border-devos-border/60 min-h-[90px] flex flex-col justify-between"
                >
                  <span className="text-[10px] font-bold text-devos-muted">{day}</span>
                  <div className="space-y-1">
                    {dayTasks.map((t) => (
                      <div
                        key={t.id}
                        className="p-1 rounded bg-devos-card border border-devos-accent/40 text-[9px] truncate text-devos-text"
                      >
                        {t.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add Task Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-devos-card border border-devos-border rounded-xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-devos-text flex items-center gap-2">
              <Plus className="w-5 h-5 text-devos-emerald" /> Create New Task
            </h3>
            <form onSubmit={handleCreateTask} className="space-y-3">
              <div>
                <label className="text-xs text-devos-muted block mb-1">Task Title</label>
                <input
                  type="text"
                  placeholder="e.g. Optimize Redis Caching Layer"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                  autoFocus
                />
              </div>

              <div>
                <label className="text-xs text-devos-muted block mb-1">Description</label>
                <textarea
                  rows={3}
                  placeholder="Details and technical specifications..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-devos-muted block mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as TaskPriority)}
                    className="w-full px-3 py-2 rounded-lg glass-input text-xs text-devos-text"
                  >
                    <option value="urgent">Urgent</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-devos-muted block mb-1">Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg glass-input text-xs text-devos-text"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-devos-muted block mb-1">
                  Subtasks Checklist (One per line)
                </label>
                <textarea
                  rows={3}
                  placeholder="Subtask 1&#10;Subtask 2"
                  value={subtasksInput}
                  onChange={(e) => setSubtasksInput(e.target.value)}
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
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-devos-emerald text-white hover:bg-devos-emerald/90"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
