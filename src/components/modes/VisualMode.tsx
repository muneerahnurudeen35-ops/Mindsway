import React, { useState } from 'react';
import { VisualContent, VisualDiagramNode } from '../../types';
import {
  Eye,
  Layers,
  ArrowRight,
  Sparkles,
  Info,
  CheckCircle2,
  GitCommit,
  Network,
  Maximize2,
} from 'lucide-react';

interface VisualModeProps {
  content: VisualContent;
  title: string;
}

export const VisualMode: React.FC<VisualModeProps> = ({ content, title }) => {
  const [activeDiagramIndex, setActiveDiagramIndex] = useState(0);
  const [selectedNode, setSelectedNode] = useState<VisualDiagramNode | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const currentDiagram = content.diagrams[activeDiagramIndex] || content.diagrams[0];

  if (!currentDiagram) {
    return (
      <div className="p-8 text-center text-zinc-400 bg-[#161618] rounded-3xl border border-white/5">
        No visual diagram available for this lesson.
      </div>
    );
  }

  return (
    <div id="visual-mode-container" className="max-w-5xl mx-auto space-y-8 animate-fadeIn">
      {/* Diagram Selector if multiple */}
      {content.diagrams.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {content.diagrams.map((diag, i) => (
            <button
              key={diag.id || i}
              onClick={() => {
                setActiveDiagramIndex(i);
                setSelectedNode(null);
                setActiveStepIndex(0);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all ${
                activeDiagramIndex === i
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                  : 'bg-[#161618] border-white/5 text-zinc-400 hover:border-white/10 hover:text-zinc-200'
              }`}
            >
              {diag.title}
            </button>
          ))}
        </div>
      )}

      {/* Main Diagram Canvas Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#161618] border border-white/5 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                Visual Diagram Mode
              </span>
              <span className="text-xs text-zinc-400 capitalize">
                {currentDiagram.type}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white mt-1">{currentDiagram.title}</h2>
          </div>

          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-200 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>Click any node below to inspect its mechanism!</span>
          </div>
        </div>

        {/* Embedded SVG Schematics (if present) */}
        {currentDiagram.svgIllustration && (
          <div
            className="w-full overflow-hidden rounded-2xl border border-white/5 bg-[#0A0A0B] p-2 sm:p-4 flex items-center justify-center shadow-inner"
            dangerouslySetInnerHTML={{ __html: currentDiagram.svgIllustration }}
          />
        )}

        {/* Interactive Concept Map Node Grid */}
        {currentDiagram.nodes && currentDiagram.nodes.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                <Network className="w-4 h-4 text-indigo-400" />
                <span>Interactive Component Nodes</span>
              </h3>
              {selectedNode && (
                <button
                  onClick={() => setSelectedNode(null)}
                  className="text-xs text-zinc-400 hover:text-zinc-200"
                >
                  Clear Selection
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {currentDiagram.nodes.map((node) => {
                const isSelected = selectedNode?.id === node.id;
                return (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-indigo-500/10 border-indigo-500 text-white shadow-lg scale-[1.02]'
                        : 'bg-[#1E1E22] border-white/5 hover:border-white/10 hover:bg-[#25252A]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="w-3 h-3 rounded-full shrink-0 shadow-sm"
                        style={{ backgroundColor: node.color || '#6366F1' }}
                      />
                      <span className="text-[10px] font-mono text-zinc-500">
                        Node #{node.id}
                      </span>
                    </div>
                    <div className="font-bold text-xs sm:text-sm text-white">{node.label}</div>
                    <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                      {node.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Selected Node Details Drawer */}
            {selectedNode && (
              <div className="p-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 animate-fadeIn space-y-2">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3.5 h-3.5 rounded-full"
                    style={{ backgroundColor: selectedNode.color || '#6366F1' }}
                  />
                  <h4 className="font-bold text-sm text-white">{selectedNode.label}</h4>
                </div>
                <p className="text-xs text-zinc-200 leading-relaxed">
                  {selectedNode.description}
                </p>

                {/* Connections associated with this node */}
                {currentDiagram.connections && (
                  <div className="pt-2 border-t border-indigo-500/20 text-xs">
                    <span className="text-[11px] font-semibold text-indigo-300 block mb-1">
                      Path Relationships:
                    </span>
                    <div className="space-y-1">
                      {currentDiagram.connections
                        .filter(
                          (c) => c.from === selectedNode.id || c.to === selectedNode.id
                        )
                        .map((c, cIdx) => (
                          <div
                            key={cIdx}
                            className="flex items-center gap-2 text-indigo-200 text-[11px]"
                          >
                            <span className="font-mono text-indigo-400">{c.from}</span>
                            <ArrowRight className="w-3 h-3 text-indigo-400" />
                            <span className="font-mono text-indigo-400">{c.to}</span>
                            <span className="text-zinc-400">({c.label || 'Connected'})</span>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Step-by-step Process Flow Navigator */}
        {currentDiagram.steps && currentDiagram.steps.length > 0 && (
          <div className="p-6 rounded-2xl bg-[#0A0A0B] border border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                <GitCommit className="w-4 h-4 text-emerald-400" />
                <span>Step-by-Step Flow Progression</span>
              </h3>
              <div className="flex items-center gap-2">
                <button
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  className="px-3 py-1 rounded-lg bg-[#1E1E22] hover:bg-[#25252A] disabled:opacity-30 text-xs font-semibold text-zinc-300 border border-white/10"
                >
                  Prev
                </button>
                <span className="text-xs text-zinc-400 font-mono">
                  {activeStepIndex + 1} / {currentDiagram.steps.length}
                </span>
                <button
                  disabled={activeStepIndex === currentDiagram.steps.length - 1}
                  onClick={() =>
                    setActiveStepIndex((prev) =>
                      Math.min(currentDiagram.steps!.length - 1, prev + 1)
                    )
                  }
                  className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 text-xs font-semibold text-white shadow-sm border border-indigo-400/20"
                >
                  Next Step
                </button>
              </div>
            </div>

            {/* Stepper Timeline Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {currentDiagram.steps.map((st, sIdx) => (
                <button
                  key={sIdx}
                  onClick={() => setActiveStepIndex(sIdx)}
                  className={`flex-1 min-w-[120px] p-2.5 rounded-xl border text-left transition-all ${
                    activeStepIndex === sIdx
                      ? 'bg-emerald-500/10 border-emerald-500 text-white shadow-sm'
                      : 'bg-[#161618] border-white/5 text-zinc-400 hover:border-white/10'
                  }`}
                >
                  <div className="text-[10px] font-bold text-emerald-400">Step {sIdx + 1}</div>
                  <div className="text-xs font-semibold truncate text-zinc-200">{st.title}</div>
                </button>
              ))}
            </div>

            {/* Active Step Card */}
            {currentDiagram.steps[activeStepIndex] && (
              <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 animate-fadeIn space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <h4 className="font-bold text-sm text-emerald-200">
                    {currentDiagram.steps[activeStepIndex].title}
                  </h4>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {currentDiagram.steps[activeStepIndex].description}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Visual Takeaway Banner */}
        {currentDiagram.takeaway && (
          <div className="p-4 rounded-2xl bg-[#0A0A0B] border border-white/5 text-xs text-zinc-300 flex items-start gap-3">
            <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block mb-0.5">Visual Rule of Thumb</span>
              <p className="text-zinc-400">{currentDiagram.takeaway}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
