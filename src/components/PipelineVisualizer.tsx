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
            className="inline-flex items-center gap-1.5 rounded-md border border-[#00F0FF]/35 bg-[#05151E]/95 px-2.5 py-1 text-[#D4FAFF] shadow-[0_0_18px_-6px_rgba(0,240,255,0.55)]"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#00FF9D] shadow-[0_0_8px_#00FF9D]"
            />
            {node}
          </motion.span>

          {index < nodes.length - 1 && (
            <span
              aria-hidden="true"
              className="relative inline-block h-[2px] w-6 overflow-hidden rounded-full bg-[#00F0FF]/25"
            >
              <span
                className="animate-pulse-beam absolute inset-y-0 left-0 w-3.5 rounded-full bg-gradient-to-r from-[#00FF9D] via-[#00F0FF] to-[#A855F7]"
                style={{ animationDelay: `${index * 0.4}s` }}
              />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
