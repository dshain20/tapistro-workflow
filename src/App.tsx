import { useState } from 'react';
import WorkflowCanvas from './components/WorkflowCanvas';
import { sampleWorkflow } from './data/sampleWorkflow';
import { WorkflowDefinition } from './types/workflow';

function App() {
  const [workflow, setWorkflow] = useState<WorkflowDefinition>(sampleWorkflow);
  const [isEditMode, setIsEditMode] = useState(true);

  const handleWorkflowChange = (updatedWorkflow: WorkflowDefinition) => {
    setWorkflow(updatedWorkflow);
  };

  const handleToggleEditMode = (editMode: boolean) => {
    setIsEditMode(editMode);
  };
  return (
    <div className="h-screen w-full bg-slate-900 relative">

      <WorkflowCanvas
        workflow={workflow}
        isEditMode={isEditMode}
        onToggleEditMode={handleToggleEditMode}
        onWorkflowChange={handleWorkflowChange}
      />
    </div>
  );
}

export default App;
