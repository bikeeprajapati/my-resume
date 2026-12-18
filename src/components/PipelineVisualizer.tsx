'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface PipelineVisualizerProps {
  nodes: string[];
}

export function PipelineVisualizer({ nodes }: PipelineVisualizerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-label="AI inference pipeline"
      className="flex flex-wrap items-center gap-2 font-mono-hud text-[11px] sm:text-xs"
    >
      {nodes.map((node, index) => (
        <div key={node} className="inline-flex items-center gap-2">
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
            className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/25 bg-[#081713]/90 px-2.5 py-1 text-emerald-200 shadow-[0_0_16px_-6px_rgba(16,185,129,0.45)]"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-cyan-400"
            />
            {node}
          </motion.span>

          {index < nodes.length - 1 && (
            <span
              aria-hidden="true"
              className="relative inline-block h-[2px] w-5 overflow-hidden rounded-full bg-emerald-500/25"
            >
              <span
                className="animate-pulse-beam absolute inset-y-0 left-0 w-3 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-300 to-violet-400"
                style={{ animationDelay: `${index * 0.45}s` }}
              />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
