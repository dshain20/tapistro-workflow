import React from 'react';
import { NodeProps } from 'reactflow';
import { Play, Webhook } from 'lucide-react';
import BaseNode from './BaseNode';

const StartNode: React.FC<NodeProps> = ({ data, id }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      className="start-node"
    >
      <div className="p-3 pt-0">
        <div className="flex items-center space-x-2 mb-2">
          <div className="p-2 bg-emerald-500/20 rounded-lg">
            <Play className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex-1">
            <div className="text-xs text-slate-400 uppercase tracking-wide">Start Node</div>
            <div className="text-sm text-white">
              {data.config?.type === 'webhook' ? 'Webhook Trigger' : 'Data Input'}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-xs text-slate-300">
            <Webhook className="w-3 h-3" />
            <span>Trigger Type: {data.config?.type || 'Manual'}</span>
          </div>
          {data.config?.endpoint && (
            <div className="text-xs text-slate-400 truncate">
              Endpoint: {data.config.endpoint}
            </div>
          )}
        </div>
      </div>
    </BaseNode>
  );
};

export default StartNode;
