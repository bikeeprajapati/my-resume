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
            transition={{ duration: 0.3, delay: index * 0.08 }}
            className="inline-flex items-center gap-1.5 rounded-sm border-2 border-white/20 bg-[#13161E] px-2.5 py-1 font-bold text-[#F6F4EE] shadow-[3px_3px_0_#000]"
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#FFB800]" />
            {node}
          </motion.span>

          {index < nodes.length - 1 && (
            <span
              aria-hidden="true"
              className="relative inline-block h-[3px] w-5 overflow-hidden bg-white/15"
            >
              <span
                className="animate-pulse-beam absolute inset-y-0 left-0 w-3.5 bg-[#FF3B30]"
                style={{ animationDelay: `${index * 0.35}s` }}
              />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
