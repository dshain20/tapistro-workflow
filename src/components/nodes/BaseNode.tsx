import React from 'react';
import { Handle, Position } from 'reactflow';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useGroupCollapse } from '../../hooks/useGroupCollapse';

interface BaseNodeProps {
  id: string;
  data: {
    title: string;
    description?: string;
    collapsed?: boolean;
    config: Record<string, any>;
  };
  children: React.ReactNode;
  className?: string;
  handleStyle?: Record<string, any>;
}

const BaseNode: React.FC<BaseNodeProps> = ({
  id,
  data,
  children,
  className = '',
  handleStyle = {},
}) => {
  const { toggle } = useGroupCollapse(id);

  return (
    <div className={`relative min-w-[200px] ${className}`}>
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 !bg-slate-400 !border-2 !border-white"
        style={handleStyle}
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

        {!data.collapsed && children}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 !bg-slate-400 !border-2 !border-white"
        style={handleStyle}
      />
    </div>
  );
};

export default BaseNode;
