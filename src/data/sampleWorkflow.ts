import { WorkflowDefinition } from '../types/workflow';

export const sampleWorkflow: WorkflowDefinition = {
  id: 'workflow-1',
  name: 'User Registration Workflow',
  description: 'Automated user registration and welcome email workflow',
  nodes: [
    {
      id: 'start-1',
      type: 'start',
      label: 'User Registration',
      data: {
        title: 'User Registration Trigger',
        description: 'Triggered when a new user registers',
        config: {
          type: 'webhook',
          endpoint: '/api/webhooks/user-register',
        },
      },
      position: { x: 250, y: 50 },
    },
    {
      id: 'action-1',
      type: 'action',
      label: 'Validate User Data',
      data: {
        title: 'Validate User Data',
        description: 'Validate user registration data',
        config: {
          action: 'Validate User Input',
          parameters: {
            requiredFields: ['email', 'password', 'name'],
            emailValidation: true,
            passwordMinLength: 8,
          },
        },
      },
      position: { x: 250, y: 200 },
    },
    {
      id: 'decision-1',
      type: 'decision',
      label: 'Is Valid?',
      data: {
        title: 'Validation Check',
        description: 'Check if user data is valid',
        config: {
          condition: 'validation.isValid === true',
          conditionType: 'expression',
        },
      },
      position: { x: 250, y: 350 },
    },
    {
      id: 'action-2',
      type: 'action',
      label: 'Create User Account',
      data: {
        title: 'Create User Account',
        description: 'Create user in database',
        config: {
          action: 'Create Database Record',
          parameters: {
            table: 'users',
            hashPassword: true,
            generateId: true,
          },
        },
      },
      position: { x: 100, y: 500 },
    },
    {
      id: 'action-3',
      type: 'action',
      label: 'Send Welcome Email',
      data: {
        title: 'Send Welcome Email',
        description: 'Send welcome email to new user',
        config: {
          action: 'Send Email',
          parameters: {
            template: 'welcome',
            to: '{{user.email}}',
            subject: 'Welcome to our platform!',
          },
        },
      },
      position: { x: 100, y: 650 },
    },
    {
      id: 'terminal-1',
      type: 'terminal',
      label: 'Registration Complete',
      data: {
        title: 'Registration Complete',
        description: 'User successfully registered',
        config: {
          result: 'success',
          output: 'User registration completed successfully',
        },
      },
      position: { x: 100, y: 800 },
    },
    {
      id: 'terminal-2',
      type: 'terminal',
      label: 'Registration Failed',
      data: {
        title: 'Registration Failed',
        description: 'User registration failed validation',
        config: {
          result: 'error',
          output: 'User registration failed due to invalid data',
        },
      },
      position: { x: 400, y: 500 },
    },
  ],
  edges: [
    { id: 'edge-1', source: 'start-1', target: 'action-1' },
    { id: 'edge-2', source: 'action-1', target: 'decision-1' },
    { id: 'edge-3', source: 'decision-1', target: 'action-2', sourceHandle: 'yes' },
    { id: 'edge-4', source: 'decision-1', target: 'terminal-2', sourceHandle: 'no' },
    { id: 'edge-5', source: 'action-2', target: 'action-3' },
    { id: 'edge-6', source: 'action-3', target: 'terminal-1' },
  ],
};
