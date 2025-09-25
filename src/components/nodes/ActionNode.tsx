import React from 'react';
import { NodeProps } from 'reactflow';
import { Zap, Settings } from 'lucide-react';
import BaseNode from './BaseNode';

const ActionNode: React.FC<NodeProps> = ({ data, id }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      className="action-node"
    >
      <div className="p-3 pt-0">
        <div className="flex items-center space-x-2 mb-2">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <Zap className="w-4 h-4 text-blue-400" />
          </div>
          <div className="flex-1">
            <div className="text-xs text-slate-400 uppercase tracking-wide">Action Node</div>
            <div className="text-sm text-white">
              {data.config?.action || 'Execute Action'}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-xs text-slate-300">
            <Settings className="w-3 h-3" />
            <span>Action: {data.config?.action || 'Not configured'}</span>
          </div>
          {data.config?.parameters && (
            <div className="text-xs text-slate-400">
              {Object.keys(data.config.parameters).length} parameter(s)
            </div>
          )}
        </div>
      </div>
    </BaseNode>
  );
};

export default ActionNode;
