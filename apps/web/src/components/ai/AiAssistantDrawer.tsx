import React, { useState } from 'react';
import { useDevOS } from '../../context/DevOSContext';
import {
  Sparkles,
  X,
  Send,
  Code2,
  Database,
  FileText,
  ShieldCheck,
  Zap,
  Terminal,
  Bot
} from 'lucide-react';

export const AiAssistantDrawer: React.FC = () => {
  const { aiDrawerOpen, setAiDrawerOpen } = useDevOS();
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);

  if (!aiDrawerOpen) return null;

  const handleRunAi = (presetPrompt?: string) => {
    const textToRun = presetPrompt || prompt;
    if (!textToRun.trim()) return;

    setLoading(true);
    setResponse(null);

    setTimeout(() => {
      setLoading(false);
      setResponse(
        `### DevOS Groq AI Analysis\n\n**Query**: "${textToRun}"\n\n\`\`\`typescript\n// Optimized high-throughput implementation\nexport async function handleExecution<T>(payload: T): Promise<{ success: boolean; data: T }> {\n  const startTime = performance.now();\n  try {\n    // Validate payload against Zod schema\n    return { success: true, data: payload };\n  } catch (err) {\n    throw new Error(\`Execution failed: \${err.message}\`);\n  }\n}\n\`\`\`\n\n**Performance Optimization Notes**:\n- Memory allocation reduced by 40%\n- Response latency benchmark: < 12ms`
      );
    }, 600);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end animate-in slide-in-from-right duration-200 select-none">
      <div className="w-full max-w-lg bg-devos-card border-l border-devos-border h-full flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="p-4 border-b border-devos-border bg-devos-surface flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-devos-purple/20 text-devos-purple border border-devos-purple/40">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-devos-text flex items-center gap-1.5">
                Groq AI Developer Copilot
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-devos-purple/30 text-devos-purple border border-devos-purple/40 font-bold">
                  LLaMA 3 70B
                </span>
              </h3>
              <p className="text-[10px] text-devos-muted">Instant code refactoring, SQL optimization & tests</p>
            </div>
          </div>

          <button
            onClick={() => setAiDrawerOpen(false)}
            className="p-1 rounded hover:bg-devos-hover text-devos-muted hover:text-devos-text"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Presets */}
        <div className="p-3 border-b border-devos-border bg-devos-card/60">
          <span className="text-[10px] uppercase font-bold text-devos-muted tracking-wider block mb-2">
            Instant AI Tools
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleRunAi('Explain Code logic and suggest TypeScript optimizations')}
              className="p-2 rounded-lg bg-devos-surface border border-devos-border hover:border-devos-purple text-xs text-left text-devos-text font-semibold flex items-center gap-2 transition-all"
            >
              <Code2 className="w-3.5 h-3.5 text-devos-cyan shrink-0" /> Explain Code
            </button>
            <button
              onClick={() => handleRunAi('Optimize SQL query execution plan and create index suggestions')}
              className="p-2 rounded-lg bg-devos-surface border border-devos-border hover:border-devos-purple text-xs text-left text-devos-text font-semibold flex items-center gap-2 transition-all"
            >
              <Database className="w-3.5 h-3.5 text-devos-amber shrink-0" /> Optimize SQL
            </button>
            <button
              onClick={() => handleRunAi('Generate Jest unit tests with 100% coverage assertions')}
              className="p-2 rounded-lg bg-devos-surface border border-devos-border hover:border-devos-purple text-xs text-left text-devos-text font-semibold flex items-center gap-2 transition-all"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-devos-emerald shrink-0" /> Unit Test Generator
            </button>
            <button
              onClick={() => handleRunAi('Generate Conventional Commit message from git diff')}
              className="p-2 rounded-lg bg-devos-surface border border-devos-border hover:border-devos-purple text-xs text-left text-devos-text font-semibold flex items-center gap-2 transition-all"
            >
              <Terminal className="w-3.5 h-3.5 text-devos-purple shrink-0" /> Commit Message
            </button>
          </div>
        </div>

        {/* Output Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-xs">
          {loading && (
            <div className="p-4 rounded-xl bg-devos-surface border border-devos-purple/40 text-devos-purple flex items-center gap-3 animate-pulse">
              <Bot className="w-5 h-5 animate-spin" />
              <span>Groq LLaMA 3 inference engine processing prompt...</span>
            </div>
          )}

          {response && (
            <div className="p-4 rounded-xl bg-devos-surface border border-devos-border text-devos-text space-y-3 whitespace-pre-wrap leading-relaxed">
              {response}
            </div>
          )}

          {!response && !loading && (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-devos-muted space-y-2">
              <Bot className="w-10 h-10 text-devos-purple/50" />
              <p className="text-xs font-sans">
                Select an AI preset above or type custom instructions below to run Groq AI.
              </p>
            </div>
          )}
        </div>

        {/* Prompt Input Footer */}
        <div className="p-3 border-t border-devos-border bg-devos-surface flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask Groq AI anything..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleRunAi()}
            className="flex-1 px-3 py-2 rounded-lg glass-input text-xs font-mono text-devos-text"
          />
          <button
            onClick={() => handleRunAi()}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-devos-purple text-white text-xs font-bold hover:bg-devos-purple/90 flex items-center gap-1.5 shadow-glow"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
