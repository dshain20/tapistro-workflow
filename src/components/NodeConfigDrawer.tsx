import React, { useState, useEffect } from 'react';
import { X, Save, Settings } from 'lucide-react';
import { NodeConfig } from '../types/workflow';

interface NodeConfigDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  node: NodeConfig;
  onSave: (node: NodeConfig) => void;
  isEditMode: boolean;
}

const NodeConfigDrawer: React.FC<NodeConfigDrawerProps> = ({
  isOpen,
  onClose,
  node,
  onSave,
  isEditMode,
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    config: {} as Record<string, any>,
  });

  useEffect(() => {
    if (node) {
      setFormData({
        title: node.data.title || '',
        description: node.data.description || '',
        config: node.data.config || {},
      });
    }
  }, [node]);

  const handleSave = () => {
    if (!isEditMode) return;

    if (node) {
      const updatedNode: NodeConfig = {
        ...node,
        data: {
          ...node.data,
          title: formData.title,
          description: formData.description,
          config: formData.config,
        },
      };
      onSave(updatedNode);
    }
  };

  const handleConfigChange = (key: string, value: any) => {
    if (!isEditMode) return;

    setFormData(prev => ({
      ...prev,
      config: {
        ...prev.config,
        [key]: value,
      },
    }));
  };

  const renderNodeSpecificConfig = () => {
    if (!node) return null;

    switch (node.type) {
      case 'start':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Trigger Type
              </label>
              <select
                value={formData.config.type || 'manual'}
                onChange={(e) => handleConfigChange('type', e.target.value)}
                disabled={!isEditMode}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="manual">Manual</option>
                <option value="webhook">Webhook</option>
                <option value="schedule">Schedule</option>
                <option value="event">Event</option>
              </select>
            </div>

            {formData.config.type === 'webhook' && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Endpoint
                </label>
                <input
                  type="text"
                  value={formData.config.endpoint || ''}
                  onChange={(e) => handleConfigChange('endpoint', e.target.value)}
                  disabled={!isEditMode}
                  placeholder="/api/webhook/trigger"
                  className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}
          </div>
        );

      case 'action':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Action Type
              </label>
              <input
                type="text"
                value={formData.config.action || ''}
                onChange={(e) => handleConfigChange('action', e.target.value)}
                disabled={!isEditMode}
                placeholder="e.g., Send Email, API Call"
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Parameters (JSON)
              </label>
              <textarea
                value={JSON.stringify(formData.config.parameters || {}, null, 2)}
                onChange={(e) => {
                  try {
                    const params = JSON.parse(e.target.value);
                    handleConfigChange('parameters', params);
                  } catch {
                    // Invalid JSON, ignore
                  }
                }}
                disabled={!isEditMode}
                rows={6}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder='{"key": "value"}'
              />
            </div>
          </div>
        );

      case 'decision':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Condition
              </label>
              <input
                type="text"
                value={formData.config.condition || ''}
                onChange={(e) => handleConfigChange('condition', e.target.value)}
                disabled={!isEditMode}
                placeholder="e.g., age > 18"
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Condition Type
              </label>
              <select
                value={formData.config.conditionType || 'expression'}
                onChange={(e) => handleConfigChange('conditionType', e.target.value)}
                disabled={!isEditMode}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="expression">Expression</option>
                <option value="function">Function</option>
                <option value="api">API Check</option>
              </select>
            </div>
          </div>
        );

      case 'terminal':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Result Type
              </label>
              <select
                value={formData.config.result || 'success'}
                onChange={(e) => handleConfigChange('result', e.target.value)}
                disabled={!isEditMode}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="success">Success</option>
                <option value="error">Error</option>
                <option value="cancelled">Cancelled</option>
                <option value="timeout">Timeout</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Output Data
              </label>
              <textarea
                value={formData.config.output || ''}
                onChange={(e) => handleConfigChange('output', e.target.value)}
                disabled={!isEditMode}
                rows={4}
                placeholder="Final output or message"
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen || !node) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="absolute right-0 top-0 h-full w-96 bg-slate-800 shadow-2xl border-l border-slate-700">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-700">
            <div className="flex items-center space-x-2">
              <Settings className="w-5 h-5 text-blue-400" />
              <h2 className="text-lg font-semibold text-white">
                {isEditMode ? 'Node Configuration' : 'Node Details'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              {/* Basic Info */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-slate-300 uppercase tracking-wide">
                  Basic Information
                </h3>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    disabled={!isEditMode}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    disabled={!isEditMode}
                    rows={3}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Node-specific config */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-slate-300 uppercase tracking-wide">
                  {node.type} Configuration
                </h3>
                {renderNodeSpecificConfig()}
              </div>
            </div>
          </div>

          {/* Footer */}
          {isEditMode && (
            <div className="flex justify-end space-x-3 p-6 border-t border-slate-700">
              <button
                onClick={onClose}
                className="px-4 py-2 text-slate-300 hover:bg-slate-700 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NodeConfigDrawer;
