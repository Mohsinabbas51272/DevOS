import React, { useState } from 'react';
import { useDevOS, HttpMethod, ApiRequestItem, ApiResponse } from '../../context/DevOSContext';
import Editor from '@monaco-editor/react';
import {
  Network,
  Send,
  Plus,
  Folder,
  Globe,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Code2,
  Lock,
  Layers
} from 'lucide-react';

export const ApiManager: React.FC = () => {
  const {
    apiCollections,
    addApiRequest,
    executeApiRequest,
    activeProject,
    theme
  } = useDevOS();

  const collection = apiCollections[0];
  const [selectedReqId, setSelectedReqId] = useState<string>(
    collection?.requests[0]?.id || ''
  );
  const [method, setMethod] = useState<HttpMethod>('POST');
  const [url, setUrl] = useState('https://api.devos.local/v1/auth/login');
  const [activeTab, setActiveTabState] = useState<'params' | 'headers' | 'auth' | 'body'>('body');
  const [bodyJson, setBodyJson] = useState<string>(
    JSON.stringify({ email: 'developer@devos.io', password: 'SuperSecretPassword123!' }, null, 2)
  );
  const [bearerToken, setBearerToken] = useState('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...');

  const [executing, setExecuting] = useState(false);
  const [response, setResponse] = useState<ApiResponse | null>(
    collection?.requests[0]?.lastResponse || null
  );

  const currentReq = collection?.requests.find((r) => r.id === selectedReqId);

  const handleSelectRequest = (req: ApiRequestItem) => {
    setSelectedReqId(req.id);
    setMethod(req.method);
    setUrl(req.url);
    if (req.bodyContent) setBodyJson(req.bodyContent);
    if (req.authToken) setBearerToken(req.authToken);
    setResponse(req.lastResponse || null);
  };

  const handleSendRequest = async () => {
    setExecuting(true);
    const resp = await executeApiRequest(selectedReqId || 'req-1');
    setExecuting(false);
    setResponse(resp);
  };

  const getMethodBadge = (m: HttpMethod) => {
    switch (m) {
      case 'GET':
        return <span className="px-1.5 py-0.5 rounded bg-devos-emerald/20 text-devos-emerald text-[9px] font-extrabold font-mono">GET</span>;
      case 'POST':
        return <span className="px-1.5 py-0.5 rounded bg-devos-cyan/20 text-devos-cyan text-[9px] font-extrabold font-mono">POST</span>;
      case 'PUT':
        return <span className="px-1.5 py-0.5 rounded bg-devos-amber/20 text-devos-amber text-[9px] font-extrabold font-mono">PUT</span>;
      case 'DELETE':
        return <span className="px-1.5 py-0.5 rounded bg-devos-rose/20 text-devos-rose text-[9px] font-extrabold font-mono">DEL</span>;
      default:
        return <span className="px-1.5 py-0.5 rounded bg-devos-purple/20 text-devos-purple text-[9px] font-extrabold font-mono">{m}</span>;
    }
  };

  return (
    <div className="h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden select-none">
      {/* Top Header */}
      <div className="p-4 border-b border-devos-border bg-devos-card flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-devos-rose/10 border border-devos-rose/30 text-devos-rose">
            <Network className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-devos-text flex items-center gap-2">
              DevOS Mini Postman API Client
            </h2>
            <p className="text-xs text-devos-muted">
              Test and inspect REST APIs for <span className="text-devos-cyan font-bold">{activeProject?.name}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-devos-emerald flex items-center gap-1.5 font-bold">
            <span className="w-2 h-2 rounded-full bg-devos-emerald animate-ping" /> Environment: Localhost (3000)
          </span>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Collections Tree Sidebar */}
        <div className="w-72 border-r border-devos-border bg-devos-card/50 flex flex-col shrink-0">
          <div className="p-3 border-b border-devos-border flex items-center justify-between">
            <span className="text-xs font-bold text-devos-muted uppercase tracking-wider">
              API Collections
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {apiCollections.map((col) => (
              <div key={col.id} className="space-y-1">
                <div className="px-2 py-1 flex items-center gap-2 text-xs font-bold text-devos-text">
                  <Folder className="w-3.5 h-3.5 text-devos-accent" />
                  <span>{col.name}</span>
                </div>
                <div className="pl-4 space-y-1">
                  {col.requests.map((req) => (
                    <div
                      key={req.id}
                      onClick={() => handleSelectRequest(req)}
                      className={`p-2 rounded-lg border flex items-center justify-between cursor-pointer text-xs transition-all ${
                        req.id === selectedReqId
                          ? 'bg-devos-surface border-devos-rose text-devos-text'
                          : 'border-transparent text-devos-muted hover:text-devos-text hover:bg-devos-surface/40'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        {getMethodBadge(req.method)}
                        <span className="truncate font-semibold">{req.name.split(' ').pop()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Request & Response Runner */}
        <div className="flex-1 flex flex-col bg-devos-bg overflow-hidden">
          {/* Request URL Input Bar */}
          <div className="p-3 border-b border-devos-border bg-devos-surface flex items-center gap-2">
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value as HttpMethod)}
              className="px-3 py-2 rounded-lg glass-input text-xs font-mono font-bold text-devos-cyan"
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
              <option value="PATCH">PATCH</option>
            </select>

            <div className="flex-1 relative">
              <Globe className="w-3.5 h-3.5 text-devos-muted absolute left-3 top-3" />
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-lg glass-input text-xs font-mono text-devos-text"
              />
            </div>

            <button
              onClick={handleSendRequest}
              disabled={executing}
              className="px-5 py-2 rounded-lg bg-devos-rose text-white font-bold text-xs hover:bg-devos-rose/90 flex items-center gap-2 shadow-glow transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{executing ? 'Sending...' : 'Send'}</span>
            </button>
          </div>

          {/* Request Configuration Tabs */}
          <div className="h-48 border-b border-devos-border flex flex-col bg-devos-card/30">
            <div className="flex items-center gap-4 px-4 border-b border-devos-border bg-devos-surface text-xs font-semibold">
              <button
                onClick={() => setActiveTabState('body')}
                className={`py-2 border-b-2 transition-colors ${
                  activeTab === 'body' ? 'border-devos-rose text-devos-text' : 'border-transparent text-devos-muted'
                }`}
              >
                Body (JSON)
              </button>
              <button
                onClick={() => setActiveTabState('auth')}
                className={`py-2 border-b-2 transition-colors ${
                  activeTab === 'auth' ? 'border-devos-rose text-devos-text' : 'border-transparent text-devos-muted'
                }`}
              >
                Authorization (Bearer)
              </button>
              <button
                onClick={() => setActiveTabState('headers')}
                className={`py-2 border-b-2 transition-colors ${
                  activeTab === 'headers' ? 'border-devos-rose text-devos-text' : 'border-transparent text-devos-muted'
                }`}
              >
                Headers
              </button>
            </div>

            <div className="flex-1 overflow-hidden p-2">
              {activeTab === 'body' && (
                <Editor
                  height="100%"
                  language="json"
                  theme={theme === 'light' ? 'vs' : 'vs-dark'}
                  value={bodyJson}
                  onChange={(val) => setBodyJson(val || '')}
                  options={{
                    fontSize: 12,
                    fontFamily: 'JetBrains Mono, monospace',
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    automaticLayout: true
                  }}
                />
              )}

              {activeTab === 'auth' && (
                <div className="p-4 space-y-2 max-w-lg">
                  <label className="text-xs text-devos-muted block">Bearer Token</label>
                  <input
                    type="text"
                    value={bearerToken}
                    onChange={(e) => setBearerToken(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg glass-input text-xs font-mono text-devos-text"
                  />
                </div>
              )}

              {activeTab === 'headers' && (
                <div className="p-3 font-mono text-xs text-devos-muted space-y-1">
                  <div className="flex justify-between border-b border-devos-border pb-1">
                    <span>Content-Type</span>
                    <span className="text-devos-text">application/json</span>
                  </div>
                  <div className="flex justify-between border-b border-devos-border pb-1">
                    <span>Accept</span>
                    <span className="text-devos-text">application/json</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Response Viewer Panel */}
          <div className="flex-1 flex flex-col bg-devos-bg overflow-hidden">
            <div className="p-3 border-b border-devos-border bg-devos-surface flex items-center justify-between text-xs font-bold">
              <span className="text-devos-text flex items-center gap-2">
                <Code2 className="w-4 h-4 text-devos-emerald" /> Response Output
              </span>

              {response && (
                <div className="flex items-center gap-4 text-[11px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-devos-emerald/20 text-devos-emerald border border-devos-emerald/30 font-bold">
                    {response.status} {response.statusText}
                  </span>
                  <span className="text-devos-muted">
                    Time: <span className="text-devos-cyan font-bold">{response.timeMs} ms</span>
                  </span>
                  <span className="text-devos-muted">
                    Size: <span className="text-devos-amber font-bold">{response.sizeBytes} B</span>
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-hidden">
              {response ? (
                <Editor
                  height="100%"
                  language="json"
                  theme={theme === 'light' ? 'vs' : 'vs-dark'}
                  value={JSON.stringify(response.data, null, 2)}
                  options={{
                    readOnly: true,
                    fontSize: 12,
                    fontFamily: 'JetBrains Mono, monospace',
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    automaticLayout: true
                  }}
                />
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-devos-muted">
                  Click "Send" to issue HTTP request.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
