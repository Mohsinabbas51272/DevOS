import React, { useState } from 'react';
import { useDevOS, CredentialVaultItem } from '../../context/DevOSContext';
import {
  Lock,
  Eye,
  EyeOff,
  Copy,
  Check,
  Plus,
  ShieldCheck,
  Search,
  Key
} from 'lucide-react';

export const CredentialsVault: React.FC = () => {
  const { credentials, addCredential, activeProject } = useDevOS();
  const projectCreds = credentials.filter((c) => c.projectId === activeProject?.id) || credentials;

  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [type, setType] = useState<CredentialVaultItem['type']>('api_key');
  const [environment, setEnvironment] = useState<'Production' | 'Staging' | 'Development'>('Production');
  const [secretValue, setSecretValue] = useState('');
  const [description, setDescription] = useState('');

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = (id: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleCreateCredential = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !secretValue.trim()) return;

    addCredential({
      name: name.toUpperCase().replace(/\s+/g, '_'),
      type,
      environment,
      secretValue,
      description
    });

    setName('');
    setSecretValue('');
    setDescription('');
    setModalOpen(false);
  };

  const filteredCreds = projectCreds.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.environment.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden select-none">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-devos-cyan/10 border border-devos-cyan/30 text-devos-cyan">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-devos-text flex items-center gap-2">
              Encrypted Credentials Vault
            </h2>
            <p className="text-xs text-devos-muted">
              Secure key storage for <span className="text-devos-cyan font-bold">{activeProject?.name}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-devos-muted absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search keys..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-lg glass-input text-xs w-48"
            />
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="px-3.5 py-1.5 rounded-lg bg-devos-cyan text-black font-bold text-xs hover:bg-devos-cyan/90 transition-all flex items-center gap-1.5 shadow-glow-cyan"
          >
            <Plus className="w-4 h-4" /> Add Secret
          </button>
        </div>
      </div>

      {/* Grid of Credentials */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 flex-1 overflow-y-auto pr-1">
        {filteredCreds.map((cred) => {
          const isRevealed = !!revealedIds[cred.id];
          const isCopied = copiedId === cred.id;

          return (
            <div
              key={cred.id}
              className="bg-devos-card border border-devos-border rounded-xl p-4 space-y-3 shadow-lg hover:border-devos-cyan/50 transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 truncate">
                  <Key className="w-4 h-4 text-devos-cyan shrink-0" />
                  <span className="text-xs font-extrabold text-devos-text font-mono truncate">{cred.name}</span>
                </div>
                <span
                  className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded ${
                    cred.environment === 'Production'
                      ? 'bg-devos-rose/20 text-devos-rose border border-devos-rose/30'
                      : cred.environment === 'Staging'
                      ? 'bg-devos-amber/20 text-devos-amber border border-devos-amber/30'
                      : 'bg-devos-emerald/20 text-devos-emerald border border-devos-emerald/30'
                  }`}
                >
                  {cred.environment}
                </span>
              </div>

              {cred.description && (
                <p className="text-[10px] text-devos-muted line-clamp-2">{cred.description}</p>
              )}

              {/* Secret Value Display Box */}
              <div className="p-2.5 rounded-lg bg-devos-surface border border-devos-border flex items-center justify-between font-mono text-xs">
                <span className="text-devos-cyan truncate font-semibold">
                  {isRevealed ? cred.secretValue : '••••••••••••••••••••••••'}
                </span>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => toggleReveal(cred.id)}
                    className="p-1 rounded hover:bg-devos-hover text-devos-muted hover:text-devos-text"
                    title={isRevealed ? 'Hide Secret' : 'Reveal Secret'}
                  >
                    {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    onClick={() => handleCopy(cred.id, cred.secretValue)}
                    className="p-1 rounded hover:bg-devos-hover text-devos-muted hover:text-devos-text"
                    title="Copy Secret"
                  >
                    {isCopied ? (
                      <Check className="w-3.5 h-3.5 text-devos-emerald" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-devos-muted font-mono pt-1 border-t border-devos-border/30">
                <span className="uppercase">{cred.type}</span>
                <span>{new Date(cred.updatedAt).toLocaleDateString()}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Credential Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-devos-card border border-devos-border rounded-xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-devos-text flex items-center gap-2">
              <Plus className="w-5 h-5 text-devos-cyan" /> Add Secret to Vault
            </h3>
            <form onSubmit={handleCreateCredential} className="space-y-3">
              <div>
                <label className="text-xs text-devos-muted block mb-1">Key Name</label>
                <input
                  type="text"
                  placeholder="e.g. STRIPE_SECRET_KEY"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs font-mono uppercase"
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-devos-muted block mb-1">Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-lg glass-input text-xs text-devos-text"
                  >
                    <option value="api_key">API Key</option>
                    <option value="jwt_secret">JWT Secret</option>
                    <option value="db_credentials">DB URI</option>
                    <option value="ssh">SSH Key</option>
                    <option value="env_var">ENV Variable</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-devos-muted block mb-1">Environment</label>
                  <select
                    value={environment}
                    onChange={(e) => setEnvironment(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-lg glass-input text-xs text-devos-text"
                  >
                    <option value="Production">Production</option>
                    <option value="Staging">Staging</option>
                    <option value="Development">Development</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-devos-muted block mb-1">Secret Value</label>
                <input
                  type="password"
                  placeholder="sk_live_..."
                  value={secretValue}
                  onChange={(e) => setSecretValue(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg glass-input text-xs font-mono text-devos-text"
                />
              </div>

              <div>
                <label className="text-xs text-devos-muted block mb-1">Description</label>
                <input
                  type="text"
                  placeholder="Usage notes..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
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
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-devos-cyan text-black hover:bg-devos-cyan/90"
                >
                  Save Secret
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
