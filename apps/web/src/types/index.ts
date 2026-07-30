export type WorkspaceType = 'Company' | 'Personal' | 'Freelance';

export interface Workspace {
  id: string;
  name: string;
  type: WorkspaceType;
  icon: string;
  color: string;
  projectCount: number;
}

export interface Project {
  id: string;
  workspaceId: string;
  name: string;
  tagline: string;
  icon: string;
  color: string;
  status: 'Active' | 'Planning' | 'Archived' | 'Deployed';
  repoUrl?: string;
  updatedAt: string;
}

export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  assignee?: string;
  subtasks: Subtask[];
  tags: string[];
  timeSpentMinutes: number;
  createdAt: string;
}

export interface NoteFolder {
  id: string;
  name: string;
  icon?: string;
}

export interface Note {
  id: string;
  projectId: string;
  folderId?: string;
  title: string;
  content: string;
  tags: string[];
  isPinned: boolean;
  isArchived: boolean;
  updatedAt: string;
}

export type SnippetLanguage = 'js' | 'ts' | 'react' | 'sql' | 'bash' | 'python' | 'php' | 'html' | 'css';

export interface CodeSnippet {
  id: string;
  projectId: string;
  title: string;
  language: SnippetLanguage;
  code: string;
  description?: string;
  tags: string[];
  isFavorite: boolean;
  updatedAt: string;
}

export type SqlItemType = 'query' | 'view' | 'procedure' | 'function' | 'migration';
export type DbEngine = 'PostgreSQL' | 'MySQL' | 'SQL Server' | 'SQLite';

export interface SqlQueryItem {
  id: string;
  projectId: string;
  title: string;
  query: string;
  type: SqlItemType;
  dbType: DbEngine;
  lastRunAt?: string;
  executionNotes?: string;
}

export interface DbColumn {
  name: string;
  type: string;
  isPk?: boolean;
  isFk?: boolean;
  nullable?: boolean;
}

export interface DbRelation {
  targetTable: string;
  targetColumn: string;
  type: 'one-to-one' | 'one-to-many' | 'many-to-many';
}

export interface DbTableSchema {
  tableName: string;
  description?: string;
  columns: DbColumn[];
  relations?: DbRelation[];
  posX: number;
  posY: number;
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface ApiHeader {
  key: string;
  value: string;
  enabled: boolean;
}

export interface ApiResponse {
  status: number;
  statusText: string;
  timeMs: number;
  sizeBytes: number;
  data: any;
}

export interface ApiRequestItem {
  id: string;
  collectionId: string;
  name: string;
  method: HttpMethod;
  url: string;
  headers: ApiHeader[];
  authType: 'none' | 'bearer' | 'apiKey';
  authToken?: string;
  bodyType: 'none' | 'json' | 'form';
  bodyContent?: string;
  lastResponse?: ApiResponse;
}

export interface ApiCollection {
  id: string;
  projectId: string;
  name: string;
  requests: ApiRequestItem[];
}

export interface CredentialVaultItem {
  id: string;
  projectId: string;
  name: string;
  type: 'api_key' | 'jwt_secret' | 'ssh' | 'db_credentials' | 'env_var';
  environment: 'Production' | 'Staging' | 'Development';
  secretValue: string;
  description?: string;
  updatedAt: string;
}

export interface DeploymentItem {
  id: string;
  projectId: string;
  environment: 'Production' | 'Staging' | 'Development';
  status: 'success' | 'building' | 'failed' | 'rollback';
  version: string;
  commitHash: string;
  branch: string;
  author: string;
  deployedAt: string;
  logs: string[];
}

export interface FileItem {
  id: string;
  projectId: string;
  filename: string;
  fileSizeBytes: number;
  category: 'image' | 'pdf' | 'zip' | 'video' | 'code';
  url: string;
  uploadedAt: string;
}

export interface BookmarkItem {
  id: string;
  projectId: string;
  title: string;
  url: string;
  category: 'github' | 'stackoverflow' | 'docs' | 'youtube' | 'article';
  tags: string[];
  addedAt: string;
}

export interface MeetingNote {
  id: string;
  projectId: string;
  title: string;
  date: string;
  agenda: string[];
  summary: string;
  actionItems: { id: string; title: string; done: boolean }[];
  recordingLink?: string;
}

export interface TimeLog {
  id: string;
  projectId: string;
  taskTitle: string;
  durationSeconds: number;
  date: string;
}

export interface ChangelogItem {
  id: string;
  projectId: string;
  version: string;
  date: string;
  author: string;
  added: string[];
  fixed: string[];
  removed: string[];
}
