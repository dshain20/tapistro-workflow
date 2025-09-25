import React, { useState, useCallback } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  BackgroundVariant,
  MiniMap,
} from 'reactflow';
import 'reactflow/dist/style.css';

import StartNode from './nodes/StartNode';
import ActionNode from './nodes/ActionNode';
import DecisionNode from './nodes/DecisionNode';
import TerminalNode from './nodes/TerminalNode';
import NodeConfigDrawer from './NodeConfigDrawer';
import WorkflowToolbar from './WorkflowToolbar';
import { NodeConfig, WorkflowDefinition } from '../types/workflow';

const nodeTypes = {
  start: StartNode,
  action: ActionNode,
  decision: DecisionNode,
  terminal: TerminalNode,
};

interface WorkflowCanvasProps {
  workflow: WorkflowDefinition;
  isEditMode: boolean;
  onToggleEditMode: (editMode: boolean) => void;
  onWorkflowChange: (workflow: WorkflowDefinition) => void;
}

const WorkflowCanvas: React.FC<WorkflowCanvasProps> = ({
  workflow,
  isEditMode,
  onToggleEditMode,
  onWorkflowChange,
}) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(workflow.nodes as Node[]);
  const [edges, setEdges, onEdgesChange] = useEdgesState(workflow.edges as Edge[]);
  const [selectedNode, setSelectedNode] = useState<NodeConfig | null>(null);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const onConnect = useCallback(
    (params: Connection) => {
      if (!isEditMode) return;

      const newEdge = {
        ...params,
        id: `edge-${params.source}-${params.target}-${Date.now()}`,
        animated: true, // New connections are animated (dotted)
        style: { strokeDasharray: '5,5' }, // Dotted line for unsaved connections
      };
      setEdges((eds) => addEdge(newEdge, eds));
      setHasUnsavedChanges(true);
    },
    [setEdges, isEditMode]
  );

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    if (!isEditMode) return;
  }, [isEditMode]);

  const onNodeDoubleClick = useCallback((event: React.MouseEvent, node: Node) => {
    setSelectedNode(node as NodeConfig);
    setIsConfigOpen(true);
  }, []);

  const handleNodeConfigSave = useCallback((updatedNode: NodeConfig) => {
    if (!isEditMode) return;

    setNodes((nds) =>
      nds.map((node) =>
        node.id === updatedNode.id ? { ...node, data: updatedNode.data } : node
      )
    );
    setHasUnsavedChanges(true);
    setIsConfigOpen(false);
    setSelectedNode(null);
  }, [setNodes, isEditMode]);

  const handleAddNode = useCallback((nodeType: string) => {
    if (!isEditMode) return;

    const newNode: NodeConfig = {
      id: `node-${Date.now()}`,
      type: nodeType as any,
      label: `${nodeType.charAt(0).toUpperCase() + nodeType.slice(1)} Node`,
      data: {
        title: `${nodeType.charAt(0).toUpperCase() + nodeType.slice(1)} Node`,
        description: '',
        config: {},
      },
      position: { x: Math.random() * 400 + 100, y: Math.random() * 400 + 100 },
    };

    setNodes((nds) => [...nds, newNode as Node]);
    setHasUnsavedChanges(true);
  }, [setNodes, isEditMode]);

  const handleSave = useCallback(() => {
    // Convert dotted lines to solid lines
    setEdges((eds) =>
      eds.map((edge) => ({
        ...edge,
        animated: false,
        style: { ...edge.style, strokeDasharray: 'none' },
      }))
    );
    setHasUnsavedChanges(false);

    const updatedWorkflow: WorkflowDefinition = {
      ...workflow,
      nodes: nodes as NodeConfig[],
      edges,
    };
    onWorkflowChange(updatedWorkflow);
  }, [edges, nodes, workflow, onWorkflowChange, setEdges]);

  const handleExport = useCallback(() => {
    const workflowData: WorkflowDefinition = {
      ...workflow,
      nodes: nodes as NodeConfig[],
      edges,
    };

    const dataStr = JSON.stringify(workflowData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `${workflow.name.replace(/\s+/g, '_').toLowerCase()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [workflow, nodes, edges]);

  const handleImport = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedWorkflow: WorkflowDefinition = JSON.parse(e.target?.result as string);

        // Validate the imported data structure
        if (!importedWorkflow.nodes || !importedWorkflow.edges) {
          alert('Invalid workflow file format');
          return;
        }

        setNodes(importedWorkflow.nodes as Node[]);
        setEdges(importedWorkflow.edges as Edge[]);
        onWorkflowChange(importedWorkflow);
        setHasUnsavedChanges(false);
      } catch (error) {
        alert('Error parsing workflow file');
        console.error('Import error:', error);
      }
    };
    reader.readAsText(file);

    event.target.value = '';
  }, [setNodes, setEdges, onWorkflowChange]);

  const handleNodesChange = useCallback((changes: any) => {
    onNodesChange(changes);
    setHasUnsavedChanges(true);
  }, [onNodesChange]);

  const handleEdgesChange = useCallback((changes: any) => {
    onEdgesChange(changes);
    setHasUnsavedChanges(true);
  }, [onEdgesChange]);

  const proOptions = { hideAttribution: true };

  return (
    <div className="h-screen w-full bg-slate-900 relative">
      <WorkflowToolbar
        isEditMode={isEditMode}
        onToggleEditMode={onToggleEditMode}
        onAddNode={handleAddNode}
        onSave={handleSave}
        onExport={handleExport}
        onImport={handleImport}
        workflowName={workflow.name}
        hasUnsavedChanges={hasUnsavedChanges}
      />

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onNodeDoubleClick={onNodeDoubleClick}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        fitView
        nodesDraggable={isEditMode}
        nodesConnectable={isEditMode}
        elementsSelectable={isEditMode}
        className="workflow-canvas"
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#374151" />
        <Controls className="bg-slate-800 border-slate-700" />
        <MiniMap
          className="bg-slate-800 border-slate-700"
          nodeColor={(node) => {
            switch (node.type) {
              case 'start': return '#10b981';
              case 'action': return '#3b82f6';
              case 'decision': return '#f59e0b';
              case 'terminal': return '#ef4444';
              default: return '#6b7280';
            }
          }}
        />
      </ReactFlow>

      {selectedNode && (
        <NodeConfigDrawer
          isOpen={isConfigOpen}
          onClose={() => {
            setIsConfigOpen(false);
            setSelectedNode(null);
          }}
          node={selectedNode}
          onSave={handleNodeConfigSave}
          isEditMode={isEditMode}
        />
      )}
    </div>
  );
};

export default WorkflowCanvas;
