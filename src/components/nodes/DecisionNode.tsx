import React from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { NodeProps, Handle, Position } from 'reactflow';
import { GitBranch, HelpCircle } from 'lucide-react';
import { useGroupCollapse } from '../../hooks/useGroupCollapse';

const DecisionNode: React.FC<NodeProps> = ({ data, id }) => {
  const { toggle } = useGroupCollapse(id);

  return (
    <div className="relative min-w-[200px]">
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 !bg-slate-400 !border-2 !border-white"
      />

      <div className="bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 shadow-xl">
        <div className="flex items-center justify-between p-3">
          <div className="flex-1">
            <h3 className="font-medium text-white text-sm">{data.title}</h3>
            {data.description && (
              <p className="text-xs text-slate-300 mt-1">{data.description}</p>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggle();
            }}
            aria-label={data.collapsed ? 'Expand node' : 'Collapse node'}
            className="ml-2 p-1 hover:bg-white/10 rounded transition-colors"
          >
            {data.collapsed ? (
              <ChevronRight className="w-4 h-4 text-slate-300" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-300" />
            )}
          </button>
        </div>

        {!data.collapsed && (
          <div className="p-3 pt-0">
            <div className="flex items-center space-x-2 mb-2">
              <div className="p-2 bg-amber-500/20 rounded-lg">
                <GitBranch className="w-4 h-4 text-amber-400" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-slate-400 uppercase tracking-wide">Decision Node</div>
                <div className="text-sm text-white">
                  {data.config?.condition || 'If/Else Logic'}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-xs text-slate-300">
                <HelpCircle className="w-3 h-3" />
                <span>Condition: {data.config?.condition || 'Not set'}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        id="yes"
        className="w-3 h-3 !bg-green-500 !border-2 !border-white"
        style={{ left: '30%' }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="no"
        className="w-3 h-3 !bg-red-500 !border-2 !border-white"
        style={{ left: '70%' }}
      />

      <div className="absolute -bottom-6 left-0 right-0 flex justify-between px-6">
        <span className="text-xs text-green-400 font-medium">YES</span>
        <span className="text-xs text-red-400 font-medium">NO</span>
      </div>
    </div>
  );
};

export default DecisionNode;
