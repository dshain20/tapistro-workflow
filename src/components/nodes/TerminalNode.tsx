import React from 'react';
import { NodeProps } from 'reactflow';
import { Square, CheckCircle } from 'lucide-react';
import BaseNode from './BaseNode';

const TerminalNode: React.FC<NodeProps> = ({ data, id }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      className="terminal-node"
    >
      <div className="p-3 pt-0">
        <div className="flex items-center space-x-2 mb-2">
          <div className="p-2 bg-red-500/20 rounded-lg">
            <Square className="w-4 h-4 text-red-400" />
          </div>
          <div className="flex-1">
            <div className="text-xs text-slate-400 uppercase tracking-wide">Terminal Node</div>
            <div className="text-sm text-white">
              {data.config?.result || 'End Process'}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-xs text-slate-300">
            <CheckCircle className="w-3 h-3" />
            <span>Result: {data.config?.result || 'Process Complete'}</span>
          </div>
          {data.config?.output && (
            <div className="text-xs text-slate-400">
              Output: {data.config.output}
            </div>
          )}
        </div>
      </div>
    </BaseNode>
  );
};

export default TerminalNode;
