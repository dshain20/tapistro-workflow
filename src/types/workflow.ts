export interface NodeConfig {
  id: string;
  type: 'start' | 'action' | 'decision' | 'terminal';
  label: string;
  data: {
    title: string;
    description?: string;
    config: Record<string, any>;
  };
  position: { x: number; y: number };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  type?: string;
  data?: {
    condition?: string;
  };
}

export interface WorkflowDefinition {
  id: string;
  name: string;
  description: string;
  nodes: NodeConfig[];
  edges: WorkflowEdge[];
}
