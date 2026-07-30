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
  CredentialVaultItem,
  DeploymentItem,
  FileItem,
  BookmarkItem,
  MeetingNote,
  ChangelogItem,
  TimeLog
} from '../types';

export const initialWorkspaces: Workspace[] = [
  {
    id: 'ws-company',
    name: 'Company Workspace',
    type: 'Company',
    icon: 'Building2',
    color: '#5E6AD2',
    projectCount: 2
  },
  {
    id: 'ws-personal',
    name: 'Personal Projects',
    type: 'Personal',
    icon: 'User',
    color: '#00E5FF',
    projectCount: 2
  },
  {
    id: 'ws-freelance',
    name: 'Freelance & Clients',
    type: 'Freelance',
    icon: 'Briefcase',
    color: '#10B981',
    projectCount: 1
  }
];

export const initialProjects: Project[] = [
  {
    id: 'proj-devos',
    workspaceId: 'ws-personal',
    name: 'DevOS Core',
    tagline: 'One Workspace. Every Project. Zero Chaos.',
    icon: 'Terminal',
    color: '#5E6AD2',
    status: 'Active',
    repoUrl: 'https://github.com/devos/workspace',
    updatedAt: '2026-07-30T10:00:00Z'
  },
  {
    id: 'proj-chatsnap',
    workspaceId: 'ws-personal',
    name: 'ChatSnap AI',
    tagline: 'Realtime multimodal AI chat application',
    icon: 'MessageSquare',
    color: '#00E5FF',
    status: 'Deployed',
    repoUrl: 'https://github.com/devos/chatsnap',
    updatedAt: '2026-07-29T16:30:00Z'
  },
  {
    id: 'proj-alpha',
    workspaceId: 'ws-company',
    name: 'Project Alpha Enterprise',
    tagline: 'High throughput cloud payment router',
    icon: 'ShieldCheck',
    color: '#A855F7',
    status: 'Active',
    repoUrl: 'https://github.com/corp/project-alpha',
    updatedAt: '2026-07-28T14:15:00Z'
  },
  {
    id: 'proj-beta',
    workspaceId: 'ws-company',
    name: 'Project Beta Analytics',
    tagline: 'Real-time telemetry ingestion pipeline',
    icon: 'BarChart3',
    color: '#F59E0B',
    status: 'Planning',
    repoUrl: 'https://github.com/corp/beta-analytics',
    updatedAt: '2026-07-25T09:00:00Z'
  },
  {
    id: 'proj-client-a',
    workspaceId: 'ws-freelance',
    name: 'Client A E-Commerce',
    tagline: 'Headless storefront with Next.js & Stripe',
    icon: 'ShoppingBag',
    color: '#10B981',
    status: 'Active',
    repoUrl: 'https://github.com/clienta/storefront',
    updatedAt: '2026-07-27T11:45:00Z'
  }
];

export const initialTasks: Task[] = [
  {
    id: 'task-1',
    projectId: 'proj-devos',
    title: 'Implement Monaco Editor Code Snippets Integration',
    description: 'Integrate Monaco editor with syntax highlighting for JS, TS, SQL, Python, and CSS.',
    status: 'done',
    priority: 'urgent',
    dueDate: '2026-07-30',
    assignee: 'Alex Dev',
    subtasks: [
      { id: 'st-1', title: 'Add language selector dropdown', completed: true },
      { id: 'st-2', title: 'Configure Monaco dark theme', completed: true },
      { id: 'st-3', title: 'Add quick copy and favorite toggle', completed: true }
    ],
    tags: ['Monaco', 'UI', 'Snippets'],
    timeSpentMinutes: 120,
    createdAt: '2026-07-29T10:00:00Z'
  },
  {
    id: 'task-2',
    projectId: 'proj-devos',
    title: 'Interactive Visual Database ER Diagram Renderer',
    description: 'Render interactive database tables with primary keys, foreign keys, and canvas connections.',
    status: 'in_progress',
    priority: 'high',
    dueDate: '2026-08-02',
    assignee: 'Alex Dev',
    subtasks: [
      { id: 'st-4', title: 'Define schema state structure', completed: true },
      { id: 'st-5', title: 'Render SVG relation connectors', completed: true },
      { id: 'st-6', title: 'Support adding custom tables and columns', completed: false }
    ],
    tags: ['Database', 'Canvas', 'SVG'],
    timeSpentMinutes: 90,
    createdAt: '2026-07-29T14:30:00Z'
  },
  {
    id: 'task-3',
    projectId: 'proj-devos',
    title: 'Mini Postman API Client HTTP Execution',
    description: 'Build complete HTTP request builder with status response formatting and auth bearer tokens.',
    status: 'in_progress',
    priority: 'high',
    dueDate: '2026-08-01',
    assignee: 'Sarah Engineer',
    subtasks: [
      { id: 'st-7', title: 'JSON Formatter for payload', completed: true },
      { id: 'st-8', title: 'Environment variable interpolation', completed: false }
    ],
    tags: ['API', 'Postman', 'Network'],
    timeSpentMinutes: 45,
    createdAt: '2026-07-30T08:00:00Z'
  },
  {
    id: 'task-4',
    projectId: 'proj-chatsnap',
    title: 'WebSockets Realtime Reconnection Fallback',
    description: 'Handle socket disconnects with backoff retry strategy.',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-08-05',
    assignee: 'Alex Dev',
    subtasks: [],
    tags: ['Socket.io', 'Backend'],
    timeSpentMinutes: 0,
    createdAt: '2026-07-28T09:00:00Z'
  }
];

export const initialFolders: NoteFolder[] = [
  { id: 'fold-arch', name: 'Architecture & Design' },
  { id: 'fold-guides', name: 'Developer Setup' },
  { id: 'fold-meetings', name: 'Weekly Standups' }
];

export const initialNotes: Note[] = [
  {
    id: 'note-1',
    projectId: 'proj-devos',
    folderId: 'fold-arch',
    title: 'DevOS Core Architecture Blueprint',
    content: `# DevOS System Architecture

DevOS is engineered as a unified workspace combining developer tools into a single desktop-class experience.

## Key Design Principles
- **Zero Latency Navigation**: Raycast style Command Palette (\`Cmd+K\`) for instantaneous access.
- **Monaco Code Engine**: Powered by VS Code's editor kernel.
- **Visual ER Workbench**: Instant dynamic canvas generation for PostgreSQL & MySQL schemas.
- **Mini Postman Engine**: Inline HTTP execution engine with headers & environment variables.

\`\`\`typescript
export interface DevOSModule {
  name: string;
  category: 'workspace' | 'tool' | 'devops';
  icon: string;
}
\`\`\`
`,
    tags: ['Architecture', 'Specification', 'React19'],
    isPinned: true,
    isArchived: false,
    updatedAt: '2026-07-30T09:15:00Z'
  },
  {
    id: 'note-2',
    projectId: 'proj-devos',
    folderId: 'fold-guides',
    title: 'Local Environment Setup & Microservices',
    content: `# Quickstart Guide

1. Clone repository: \`git clone https://github.com/devos/workspace.git\`
2. Install dependencies: \`npm install\`
3. Start frontend dev server: \`npm run dev\`
4. Launch NestJS API: \`npm run start:dev --workspace=apps/api\`
`,
    tags: ['Setup', 'DevEnv'],
    isPinned: false,
    isArchived: false,
    updatedAt: '2026-07-29T11:00:00Z'
  }
];

export const initialSnippets: CodeSnippet[] = [
  {
    id: 'snip-1',
    projectId: 'proj-devos',
    title: 'JWT Bearer Guard (NestJS + Prisma)',
    language: 'ts',
    description: 'Custom NestJS execution context guard to extract & verify JWT payload.',
    code: `import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);
    if (!token) throw new UnauthorizedException('Missing Authorization Header');

    try {
      const payload = await this.jwtService.verifyAsync(token);
      request['user'] = payload;
      return true;
    } catch {
      throw new UnauthorizedException('Invalid Token Signature');
    }
  }

  private extractTokenFromHeader(request: any): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}`,
    tags: ['NestJS', 'Security', 'Auth', 'JWT'],
    isFavorite: true,
    updatedAt: '2026-07-30T08:30:00Z'
  },
  {
    id: 'snip-2',
    projectId: 'proj-devos',
    title: 'Custom React 19 Hook: useLocalStorageState',
    language: 'react',
    description: 'Persistent browser state management with event synchronization.',
    code: `import { useState, useEffect } from 'react';

export function useLocalStorageState<T>(key: string, initialValue: T): [T, (val: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (err) {
      console.error(err);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (err) {
      console.error(err);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}`,
    tags: ['React', 'Hooks', 'TypeScript'],
    isFavorite: true,
    updatedAt: '2026-07-28T15:20:00Z'
  }
];

export const initialSqlItems: SqlQueryItem[] = [
  {
    id: 'sql-1',
    projectId: 'proj-devos',
    title: 'Active Workspaces with Project Stats',
    query: `SELECT 
  w.id AS workspace_id,
  w.name AS workspace_name,
  w.type AS workspace_type,
  COUNT(p.id) AS total_projects,
  SUM(CASE WHEN p.status = 'Active' THEN 1 ELSE 0 END) AS active_projects
FROM workspaces w
LEFT JOIN projects p ON p.workspace_id = w.id
GROUP BY w.id, w.name, w.type
ORDER BY total_projects DESC;`,
    type: 'query',
    dbType: 'PostgreSQL',
    lastRunAt: '2026-07-30T09:40:00Z',
    executionNotes: 'Executed in 14ms on PostgreSQL 16 server.'
  },
  {
    id: 'sql-2',
    projectId: 'proj-devos',
    title: 'Audit Logs Cleanup Procedure',
    query: `CREATE OR REPLACE FUNCTION purge_old_audit_logs(retention_days INT)
RETURNS INT AS $$
DECLARE
  deleted_count INT;
BEGIN
  DELETE FROM audit_logs 
  WHERE created_at < NOW() - (retention_days || ' days')::INTERVAL;
  
  GET DIAGNOSTICS deleted_count = ROW_COUNT;
  RETURN deleted_count;
END;
$$ LANGUAGE plpgsql;`,
    type: 'procedure',
    dbType: 'PostgreSQL',
    lastRunAt: '2026-07-29T18:00:00Z',
    executionNotes: 'Stored procedure compiled successfully.'
  }
];

export const initialDbTables: DbTableSchema[] = [
  {
    tableName: 'users',
    description: 'System user identities and profile details',
    columns: [
      { name: 'id', type: 'UUID', isPk: true },
      { name: 'email', type: 'VARCHAR(255)', nullable: false },
      { name: 'password_hash', type: 'VARCHAR(255)', nullable: false },
      { name: 'full_name', type: 'VARCHAR(100)' },
      { name: 'role', type: 'VARCHAR(50)', nullable: false },
      { name: 'created_at', type: 'TIMESTAMPTZ', nullable: false }
    ],
    relations: [],
    posX: 40,
    posY: 40
  },
  {
    tableName: 'workspaces',
    description: 'Isolated team or personal organization containers',
    columns: [
      { name: 'id', type: 'UUID', isPk: true },
      { name: 'owner_id', type: 'UUID', isFk: true },
      { name: 'name', type: 'VARCHAR(100)', nullable: false },
      { name: 'type', type: 'VARCHAR(50)', nullable: false },
      { name: 'created_at', type: 'TIMESTAMPTZ' }
    ],
    relations: [
      { targetTable: 'users', targetColumn: 'id', type: 'one-to-many' }
    ],
    posX: 380,
    posY: 40
  },
  {
    tableName: 'projects',
    description: 'Core project workspace items',
    columns: [
      { name: 'id', type: 'UUID', isPk: true },
      { name: 'workspace_id', type: 'UUID', isFk: true },
      { name: 'name', type: 'VARCHAR(100)', nullable: false },
      { name: 'status', type: 'VARCHAR(50)' },
      { name: 'repo_url', type: 'TEXT' }
    ],
    relations: [
      { targetTable: 'workspaces', targetColumn: 'id', type: 'one-to-many' }
    ],
    posX: 380,
    posY: 320
  },
  {
    tableName: 'code_snippets',
    description: 'Saved developer code snippets',
    columns: [
      { name: 'id', type: 'UUID', isPk: true },
      { name: 'project_id', type: 'UUID', isFk: true },
      { name: 'title', type: 'VARCHAR(200)', nullable: false },
      { name: 'language', type: 'VARCHAR(50)', nullable: false },
      { name: 'code', type: 'TEXT', nullable: false }
    ],
    relations: [
      { targetTable: 'projects', targetColumn: 'id', type: 'one-to-many' }
    ],
    posX: 720,
    posY: 320
  }
];

export const initialApiCollections: ApiCollection[] = [
  {
    id: 'col-auth',
    projectId: 'proj-devos',
    name: 'Authentication API',
    requests: [
      {
        id: 'req-login',
        collectionId: 'col-auth',
        name: 'POST /api/v1/auth/login',
        method: 'POST',
        url: 'https://api.devos.local/v1/auth/login',
        headers: [
          { key: 'Content-Type', value: 'application/json', enabled: true }
        ],
        authType: 'none',
        bodyType: 'json',
        bodyContent: JSON.stringify({ email: 'developer@devos.io', password: 'SuperSecretPassword123!' }, null, 2),
        lastResponse: {
          status: 200,
          statusText: 'OK',
          timeMs: 42,
          sizeBytes: 512,
          data: {
            accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
            user: { id: 'u-1', email: 'developer@devos.io', role: 'admin' }
          }
        }
      },
      {
        id: 'req-me',
        collectionId: 'col-auth',
        name: 'GET /api/v1/auth/me',
        method: 'GET',
        url: 'https://api.devos.local/v1/auth/me',
        headers: [
          { key: 'Accept', value: 'application/json', enabled: true }
        ],
        authType: 'bearer',
        authToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        bodyType: 'none',
        lastResponse: {
          status: 200,
          statusText: 'OK',
          timeMs: 18,
          sizeBytes: 280,
          data: { id: 'u-1', email: 'developer@devos.io', role: 'admin', workspaceCount: 3 }
        }
      }
    ]
  }
];

export const initialCredentials: CredentialVaultItem[] = [
  {
    id: 'cred-1',
    projectId: 'proj-devos',
    name: 'GROQ_AI_API_KEY',
    type: 'api_key',
    environment: 'Production',
    secretValue: 'gsk_99xA7kL20491823abZZx9123847',
    description: 'Groq LLaMA 3 70B inference engine key for AI Copilot',
    updatedAt: '2026-07-30T09:00:00Z'
  },
  {
    id: 'cred-2',
    projectId: 'proj-devos',
    name: 'POSTGRES_DB_URI',
    type: 'db_credentials',
    environment: 'Production',
    secretValue: 'postgresql://postgres:p4ssw0rd123@db.devos.cloud:5432/devos_prod?sslmode=require',
    description: 'Primary PostgreSQL high-availability database cluster URI',
    updatedAt: '2026-07-28T12:00:00Z'
  },
  {
    id: 'cred-3',
    projectId: 'proj-devos',
    name: 'JWT_SIGNING_SECRET',
    type: 'jwt_secret',
    environment: 'Production',
    secretValue: 'devos-super-secure-jwt-signing-key-2026!',
    description: '256-bit secret key used for session tokens',
    updatedAt: '2026-07-25T10:00:00Z'
  }
];

export const initialDeployments: DeploymentItem[] = [
  {
    id: 'dep-1',
    projectId: 'proj-devos',
    environment: 'Production',
    status: 'success',
    version: 'v1.4.2',
    commitHash: '7f9a2b1',
    branch: 'main',
    author: 'Alex Dev',
    deployedAt: '2026-07-30T08:30:00Z',
    logs: [
      '[10:29:45] Cloning repository main@7f9a2b1...',
      '[10:29:48] Running typecheck and unit tests...',
      '[10:29:52] Building production bundle apps/web...',
      '[10:29:58] Deploying to Cloud Edge CDN...',
      '[10:30:00] Deployment successful! Status 200 OK.'
    ]
  },
  {
    id: 'dep-2',
    projectId: 'proj-devos',
    environment: 'Staging',
    status: 'building',
    version: 'v1.5.0-rc1',
    commitHash: 'e3c4d51',
    branch: 'feature/er-diagrams',
    author: 'Sarah Engineer',
    deployedAt: '2026-07-30T10:45:00Z',
    logs: [
      '[10:45:01] Triggered auto-build from commit e3c4d51',
      '[10:45:04] Installing npm dependencies...',
      '[10:45:10] Compiling Vite bundle...'
    ]
  }
];

export const initialFiles: FileItem[] = [
  {
    id: 'file-1',
    projectId: 'proj-devos',
    filename: 'DevOS_Architecture_Diagram.png',
    fileSizeBytes: 2450000,
    category: 'image',
    url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    uploadedAt: '2026-07-29T14:00:00Z'
  },
  {
    id: 'file-2',
    projectId: 'proj-devos',
    filename: 'API_Specification_v1.pdf',
    fileSizeBytes: 1850000,
    category: 'pdf',
    url: '#',
    uploadedAt: '2026-07-28T16:20:00Z'
  }
];

export const initialBookmarks: BookmarkItem[] = [
  {
    id: 'bm-1',
    projectId: 'proj-devos',
    title: 'React 19 Official Release & Server Actions',
    url: 'https://react.dev/blog/2024/12/05/react-19',
    category: 'docs',
    tags: ['React19', 'Frontend', 'Docs'],
    addedAt: '2026-07-29T10:00:00Z'
  },
  {
    id: 'bm-2',
    projectId: 'proj-devos',
    title: 'Monaco Editor React Integration Guide',
    url: 'https://github.com/suren-atoyan/monaco-react',
    category: 'github',
    tags: ['Monaco', 'VSCode', 'React'],
    addedAt: '2026-07-28T11:30:00Z'
  }
];

export const initialMeetings: MeetingNote[] = [
  {
    id: 'meet-1',
    projectId: 'proj-devos',
    title: 'Sprint Planning & Feature Roadmap',
    date: '2026-07-29',
    agenda: [
      'Review Phase 1 MVP features',
      'Assign Monaco Editor & Mini Postman tasks',
      'Discuss AI Groq Integration'
    ],
    summary: 'The team approved the Phase 1 & Phase 2 specs. We prioritize Monaco integration and database designer.',
    actionItems: [
      { id: 'ai-1', title: 'Setup Monaco editor component', done: true },
      { id: 'ai-2', title: 'Build postman request runner', done: true },
      { id: 'ai-3', title: 'Prepare ER diagram canvas', done: false }
    ],
    recordingLink: 'https://loom.com/share/devos-sprint-planning-demo'
  }
];

export const initialChangelogs: ChangelogItem[] = [
  {
    id: 'cl-1',
    projectId: 'proj-devos',
    version: 'v1.4.0',
    date: '2026-07-30',
    author: 'Alex Dev',
    added: [
      'Added Raycast-inspired Cmd+K Command Palette with global workspace search',
      'Added Monaco Code Editor for Code Snippets & SQL queries',
      'Added Interactive ER Diagram DB Visualizer'
    ],
    fixed: [
      'Fixed workspace switcher dropdown positioning in dark mode',
      'Fixed API Client response time metric computation'
    ],
    removed: [
      'Deprecating plain text snippet editor'
    ]
  }
];

export const initialTimeLogs: TimeLog[] = [
  {
    id: 'tl-1',
    projectId: 'proj-devos',
    taskTitle: 'Monaco Snippets Integration',
    durationSeconds: 7200,
    date: '2026-07-29'
  },
  {
    id: 'tl-2',
    projectId: 'proj-devos',
    taskTitle: 'Mini Postman Request Client',
    durationSeconds: 4500,
    date: '2026-07-30'
  }
];
