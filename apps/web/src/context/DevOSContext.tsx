import React, { createContext, useContext, useState, useEffect } from 'react';
export * from '../types';
import {
  Workspace,
  Project,
  Task,
  NoteFolder,
  Note,
  CodeSnippet,
  SqlQueryItem,
  DbTableSchema,
  ApiCollection,
  ApiRequestItem,
  ApiResponse,
  CredentialVaultItem,
  DeploymentItem,
  FileItem,
  BookmarkItem,
  MeetingNote,
  ChangelogItem,
  TimeLog,
  TaskStatus,
  TaskPriority,
  SnippetLanguage,
  HttpMethod
} from '../types';

import {
  initialWorkspaces,
  initialProjects,
  initialTasks,
  initialFolders,
  initialNotes,
  initialSnippets,
  initialSqlItems,
  initialDbTables,
  initialApiCollections,
  initialCredentials,
  initialDeployments,
  initialFiles,
  initialBookmarks,
  initialMeetings,
  initialChangelogs,
  initialTimeLogs
} from '../mockData/initialData';

export type DevOSTab =
  | 'dashboard'
  | 'overview'
  | 'tasks'
  | 'notes'
  | 'snippets'
  | 'sql'
  | 'er_diagram'
  | 'api'
  | 'vault'
  | 'deployments'
  | 'files'
  | 'bookmarks'
  | 'meetings'
  | 'changelog'
  | 'time'
  | 'settings';

export type AppTheme = 'dark' | 'light' | 'cyberpunk';

interface DevOSContextType {
  activeWorkspaceId: string;
  setActiveWorkspaceId: (id: string) => void;
  activeProjectId: string;
  setActiveProjectId: (id: string) => void;
  activeTab: DevOSTab;
  setActiveTab: (tab: DevOSTab) => void;

  theme: AppTheme;
  setTheme: (t: AppTheme) => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  aiDrawerOpen: boolean;
  setAiDrawerOpen: (open: boolean) => void;

  workspaces: Workspace[];
  projects: Project[];
  tasks: Task[];
  folders: NoteFolder[];
  notes: Note[];
  snippets: CodeSnippet[];
  sqlItems: SqlQueryItem[];
  dbTables: DbTableSchema[];
  apiCollections: ApiCollection[];
  credentials: CredentialVaultItem[];
  deployments: DeploymentItem[];
  files: FileItem[];
  bookmarks: BookmarkItem[];
  meetings: MeetingNote[];
  changelogs: ChangelogItem[];
  timeLogs: TimeLog[];

  // Active getters
  activeWorkspace: Workspace | undefined;
  activeProject: Project | undefined;

  // Actions
  addProject: (proj: Partial<Project>) => void;
  addTask: (task: Partial<Task>) => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
  toggleSubtask: (taskId: string, subtaskId: string) => void;
  addNote: (note: Partial<Note>) => void;
  addSnippet: (snippet: Partial<CodeSnippet>) => void;
  toggleSnippetFavorite: (snippetId: string) => void;
  addSqlQuery: (item: Partial<SqlQueryItem>) => void;
  addDbTable: (table: DbTableSchema) => void;
  addApiRequest: (collectionId: string, req: Partial<ApiRequestItem>) => void;
  executeApiRequest: (reqId: string) => Promise<ApiResponse>;
  addCredential: (cred: Partial<CredentialVaultItem>) => void;
  triggerDeployment: (env: 'Production' | 'Staging' | 'Development') => void;
  rollbackDeployment: (depId: string) => void;
  addFile: (file: Partial<FileItem>) => void;
  addBookmark: (bm: Partial<BookmarkItem>) => void;
  addMeetingNote: (meeting: Partial<MeetingNote>) => void;
  addTimeLog: (log: Partial<TimeLog>) => void;
}

const DevOSContext = createContext<DevOSContextType | undefined>(undefined);

export const DevOSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [workspaces] = useState<Workspace[]>(initialWorkspaces);
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string>('ws-personal');
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [activeProjectId, setActiveProjectId] = useState<string>('proj-devos');
  const [activeTab, setActiveTab] = useState<DevOSTab>('dashboard');

  const [theme, setTheme] = useState<AppTheme>('dark');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);

  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [folders] = useState<NoteFolder[]>(initialFolders);
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [snippets, setSnippets] = useState<CodeSnippet[]>(initialSnippets);
  const [sqlItems, setSqlItems] = useState<SqlQueryItem[]>(initialSqlItems);
  const [dbTables, setDbTables] = useState<DbTableSchema[]>(initialDbTables);
  const [apiCollections, setApiCollections] = useState<ApiCollection[]>(initialApiCollections);
  const [credentials, setCredentials] = useState<CredentialVaultItem[]>(initialCredentials);
  const [deployments, setDeployments] = useState<DeploymentItem[]>(initialDeployments);
  const [files, setFiles] = useState<FileItem[]>(initialFiles);
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(initialBookmarks);
  const [meetings, setMeetings] = useState<MeetingNote[]>(initialMeetings);
  const [changelogs] = useState<ChangelogItem[]>(initialChangelogs);
  const [timeLogs, setTimeLogs] = useState<TimeLog[]>(initialTimeLogs);

  const activeWorkspace = workspaces.find((w) => w.id === activeWorkspaceId);
  const activeProject = projects.find((p) => p.id === activeProjectId);

  // Sync html theme class
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'cyberpunk', 'light');
    root.classList.add(theme);
  }, [theme]);

  // Global Keyboard listener Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const addProject = (proj: Partial<Project>) => {
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      workspaceId: activeWorkspaceId,
      name: proj.name || 'New Project',
      tagline: proj.tagline || 'Project tagline',
      icon: proj.icon || 'Folder',
      color: proj.color || '#5E6AD2',
      status: 'Active',
      repoUrl: proj.repoUrl || '',
      updatedAt: new Date().toISOString()
    };
    setProjects((prev) => [newProj, ...prev]);
    setActiveProjectId(newProj.id);
  };

  const addTask = (t: Partial<Task>) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      projectId: activeProjectId,
      title: t.title || 'New Task',
      description: t.description || '',
      status: t.status || 'todo',
      priority: t.priority || 'medium',
      dueDate: t.dueDate || new Date().toISOString().split('T')[0],
      assignee: t.assignee || 'Alex Dev',
      subtasks: t.subtasks || [],
      tags: t.tags || ['DevOS'],
      timeSpentMinutes: 0,
      createdAt: new Date().toISOString()
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const updateTaskStatus = (taskId: string, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status } : t))
    );
  };

  const toggleSubtask = (taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const updatedSubtasks = t.subtasks.map((st) =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
          );
          return { ...t, subtasks: updatedSubtasks };
        }
        return t;
      })
    );
  };

  const addNote = (n: Partial<Note>) => {
    const newNote: Note = {
      id: `note-${Date.now()}`,
      projectId: activeProjectId,
      title: n.title || 'Untitled Note',
      content: n.content || '# New Note\n\nStart typing markdown here...',
      folderId: n.folderId || initialFolders[0].id,
      tags: n.tags || ['Docs'],
      isPinned: false,
      isArchived: false,
      updatedAt: new Date().toISOString()
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const addSnippet = (s: Partial<CodeSnippet>) => {
    const newSnippet: CodeSnippet = {
      id: `snip-${Date.now()}`,
      projectId: activeProjectId,
      title: s.title || 'New Code Snippet',
      language: s.language || 'ts',
      description: s.description || 'Snippet description',
      code: s.code || '// Write code here\nconsole.log("Hello DevOS");',
      tags: s.tags || ['Utility'],
      isFavorite: false,
      updatedAt: new Date().toISOString()
    };
    setSnippets((prev) => [newSnippet, ...prev]);
  };

  const toggleSnippetFavorite = (snippetId: string) => {
    setSnippets((prev) =>
      prev.map((s) => (s.id === snippetId ? { ...s, isFavorite: !s.isFavorite } : s))
    );
  };

  const addSqlQuery = (q: Partial<SqlQueryItem>) => {
    const newQuery: SqlQueryItem = {
      id: `sql-${Date.now()}`,
      projectId: activeProjectId,
      title: q.title || 'New Query',
      query: q.query || 'SELECT * FROM users LIMIT 10;',
      type: q.type || 'query',
      dbType: q.dbType || 'PostgreSQL',
      lastRunAt: new Date().toISOString(),
      executionNotes: 'Query defined.'
    };
    setSqlItems((prev) => [newQuery, ...prev]);
  };

  const addDbTable = (table: DbTableSchema) => {
    setDbTables((prev) => [...prev, table]);
  };

  const addApiRequest = (collectionId: string, req: Partial<ApiRequestItem>) => {
    const newReq: ApiRequestItem = {
      id: `req-${Date.now()}`,
      collectionId,
      name: req.name || 'GET /api/v1/endpoint',
      method: req.method || 'GET',
      url: req.url || 'https://api.devos.local/v1/resource',
      headers: req.headers || [{ key: 'Content-Type', value: 'application/json', enabled: true }],
      authType: req.authType || 'none',
      bodyType: req.bodyType || 'none'
    };
    setApiCollections((prev) =>
      prev.map((col) =>
        col.id === collectionId
          ? { ...col, requests: [...col.requests, newReq] }
          : col
      )
    );
  };

  const executeApiRequest = async (reqId: string): Promise<ApiResponse> => {
    // Simulated realistic HTTP execution
    await new Promise((res) => setTimeout(res, 240));
    const sampleResp: ApiResponse = {
      status: 200,
      statusText: 'OK',
      timeMs: 38,
      sizeBytes: 1024,
      data: {
        success: true,
        timestamp: new Date().toISOString(),
        message: 'Endpoint executed successfully via DevOS Mini Postman',
        items: [
          { id: '1', name: 'DevOS Core API', status: 'operational' },
          { id: '2', name: 'PostgreSQL Database', status: 'connected' }
        ]
      }
    };

    setApiCollections((prev) =>
      prev.map((col) => ({
        ...col,
        requests: col.requests.map((r) =>
          r.id === reqId ? { ...r, lastResponse: sampleResp } : r
        )
      }))
    );

    return sampleResp;
  };

  const addCredential = (c: Partial<CredentialVaultItem>) => {
    const newCred: CredentialVaultItem = {
      id: `cred-${Date.now()}`,
      projectId: activeProjectId,
      name: c.name || 'NEW_SECRET_KEY',
      type: c.type || 'api_key',
      environment: c.environment || 'Development',
      secretValue: c.secretValue || 'secret_val_12345',
      description: c.description || 'Dev credential',
      updatedAt: new Date().toISOString()
    };
    setCredentials((prev) => [newCred, ...prev]);
  };

  const triggerDeployment = (env: 'Production' | 'Staging' | 'Development') => {
    const newDep: DeploymentItem = {
      id: `dep-${Date.now()}`,
      projectId: activeProjectId,
      environment: env,
      status: 'building',
      version: `v1.5.${Math.floor(Math.random() * 10)}`,
      commitHash: Math.random().toString(16).substring(2, 9),
      branch: 'main',
      author: 'Alex Dev',
      deployedAt: new Date().toISOString(),
      logs: [
        `[${new Date().toLocaleTimeString()}] Triggering manual ${env} deployment...`,
        `[${new Date().toLocaleTimeString()}] Running build pipelines...`
      ]
    };
    setDeployments((prev) => [newDep, ...prev]);

    // Simulate completion
    setTimeout(() => {
      setDeployments((prev) =>
        prev.map((d) =>
          d.id === newDep.id
            ? {
                ...d,
                status: 'success',
                logs: [...d.logs, `[${new Date().toLocaleTimeString()}] Build completed & deployed!`]
              }
            : d
        )
      );
    }, 2500);
  };

  const rollbackDeployment = (depId: string) => {
    setDeployments((prev) =>
      prev.map((d) =>
        d.id === depId
          ? {
              ...d,
              status: 'rollback',
              logs: [...d.logs, `[${new Date().toLocaleTimeString()}] Rollback executed successfully.`]
            }
          : d
      )
    );
  };

  const addFile = (f: Partial<FileItem>) => {
    const newFile: FileItem = {
      id: `file-${Date.now()}`,
      projectId: activeProjectId,
      filename: f.filename || 'uploaded_asset.png',
      fileSizeBytes: f.fileSizeBytes || 1024000,
      category: f.category || 'image',
      url: f.url || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      uploadedAt: new Date().toISOString()
    };
    setFiles((prev) => [newFile, ...prev]);
  };

  const addBookmark = (bm: Partial<BookmarkItem>) => {
    const newBm: BookmarkItem = {
      id: `bm-${Date.now()}`,
      projectId: activeProjectId,
      title: bm.title || 'Developer Resource',
      url: bm.url || 'https://github.com',
      category: bm.category || 'docs',
      tags: bm.tags || ['Resource'],
      addedAt: new Date().toISOString()
    };
    setBookmarks((prev) => [newBm, ...prev]);
  };

  const addMeetingNote = (m: Partial<MeetingNote>) => {
    const newMeeting: MeetingNote = {
      id: `meet-${Date.now()}`,
      projectId: activeProjectId,
      title: m.title || 'Team Sync Meeting',
      date: new Date().toISOString().split('T')[0],
      agenda: m.agenda || ['Review Sprint Items', 'Blockers & Action items'],
      summary: m.summary || 'Sprint objectives verified.',
      actionItems: m.actionItems || [{ id: 'ai-1', title: 'Follow up on PR', done: false }],
      recordingLink: m.recordingLink
    };
    setMeetings((prev) => [newMeeting, ...prev]);
  };

  const addTimeLog = (log: Partial<TimeLog>) => {
    const newLog: TimeLog = {
      id: `tl-${Date.now()}`,
      projectId: activeProjectId,
      taskTitle: log.taskTitle || 'Feature Development',
      durationSeconds: log.durationSeconds || 1800,
      date: new Date().toISOString().split('T')[0]
    };
    setTimeLogs((prev) => [newLog, ...prev]);
  };

  return (
    <DevOSContext.Provider
      value={{
        activeWorkspaceId,
        setActiveWorkspaceId,
        activeProjectId,
        setActiveProjectId,
        activeTab,
        setActiveTab,
        theme,
        setTheme,
        commandPaletteOpen,
        setCommandPaletteOpen,
        aiDrawerOpen,
        setAiDrawerOpen,
        workspaces,
        projects,
        tasks,
        folders,
        notes,
        snippets,
        sqlItems,
        dbTables,
        apiCollections,
        credentials,
        deployments,
        files,
        bookmarks,
        meetings,
        changelogs,
        timeLogs,
        activeWorkspace,
        activeProject,
        addProject,
        addTask,
        updateTaskStatus,
        toggleSubtask,
        addNote,
        addSnippet,
        toggleSnippetFavorite,
        addSqlQuery,
        addDbTable,
        addApiRequest,
        executeApiRequest,
        addCredential,
        triggerDeployment,
        rollbackDeployment,
        addFile,
        addBookmark,
        addMeetingNote,
        addTimeLog
      }}
    >
      {children}
    </DevOSContext.Provider>
  );
};

export const useDevOS = () => {
  const context = useContext(DevOSContext);
  if (!context) {
    throw new Error('useDevOS must be used within a DevOSProvider');
  }
  return context;
};
