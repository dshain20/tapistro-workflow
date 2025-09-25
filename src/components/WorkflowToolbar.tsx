import React from 'react';
import { Plus, Save, Workflow, Edit, Eye, Download, Upload } from 'lucide-react';

interface WorkflowToolbarProps {
  isEditMode: boolean;
  onToggleEditMode: (editMode: boolean) => void;
  onAddNode: (nodeType: string) => void;
  onSave: () => void;
  onExport: () => void;
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void;
  workflowName: string;
  hasUnsavedChanges: boolean;
}

const WorkflowToolbar: React.FC<WorkflowToolbarProps> = ({
  isEditMode,
  onToggleEditMode,
  onAddNode,
  onSave,
  onExport,
  onImport,
  workflowName,
  hasUnsavedChanges,
}) => {
  const nodeTypes = [
    { type: 'start', label: 'Start', color: 'bg-emerald-500 hover:bg-emerald-600' },
    { type: 'action', label: 'Action', color: 'bg-blue-500 hover:bg-blue-600' },
    { type: 'decision', label: 'Decision', color: 'bg-amber-500 hover:bg-amber-600' },
    { type: 'terminal', label: 'Terminal', color: 'bg-red-500 hover:bg-red-600' },
  ];

  const handleImportClick = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = onImport;
    input.click();
  };
  return (
    <div className="absolute top-0 left-0 right-0 z-10 bg-slate-800/90 backdrop-blur-sm border-b border-slate-700">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Workflow className="w-6 h-6 text-blue-400" />
            <h1 className="text-xl font-semibold text-white">{workflowName}</h1>
            {hasUnsavedChanges && (
              <span className="text-xs text-amber-400 bg-amber-400/10 px-2 py-1 rounded-full">
                Unsaved changes
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {isEditMode && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-slate-400">Add Node:</span>
              {nodeTypes.map((nodeType) => (
                <button
                  key={nodeType.type}
                  onClick={() => onAddNode(nodeType.type)}
                  className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-white text-sm font-medium transition-all duration-200 ${nodeType.color}`}
                >
                  <Plus className="w-4 h-4" />
                  <span>{nodeType.label}</span>
                </button>
              ))}
            </div>
          )}

          {/* Mode Toggle */}
          <div className="flex items-center space-x-2 bg-slate-700/50 rounded-lg p-1 border border-slate-600">
            <button
              onClick={() => onToggleEditMode(true)}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
                isEditMode
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-600/50'
              }`}
            >
              <Edit className="w-4 h-4" />
              <span>Edit</span>
            </button>
            <button
              onClick={() => onToggleEditMode(false)}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
                !isEditMode
                  ? 'bg-slate-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-600/50'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>View</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            {/* Import/Export */}
            <button
              onClick={handleImportClick}
              className="flex items-center space-x-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-all duration-200"
            >
              <Upload className="w-4 h-4" />
              <span>Import</span>
            </button>
            <button
              onClick={onExport}
              className="flex items-center space-x-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-all duration-200"
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>

            <button
              onClick={onSave}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                hasUnsavedChanges
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-slate-700 hover:bg-slate-600 text-white'
              }`}
            >
              <Save className="w-4 h-4" />
              <span>Save</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowToolbar;
