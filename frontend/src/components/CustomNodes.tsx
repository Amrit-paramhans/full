import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow'; // Correctly import the type
import { Paper, Typography } from '@mui/material';

// NOTE: We are using NodeProps<{...}> to correctly type the 'data' object.

export function UserQueryNode({ data }: NodeProps<{ prompt: string }>) {
  return (
    <Paper sx={{ p: 2, minWidth: 150 }}>
      {/* Source handle connects this node to the next one */}
      <Handle type="source" position={Position.Bottom} />
      <Typography variant="subtitle1">User Query</Typography>
      <Typography variant="body2">{data?.prompt || 'Enter query here'}</Typography>
    </Paper>
  );
}

export function KnowledgeBaseNode({ data }: NodeProps<{ documents: any[] }>) {
  return (
    <Paper sx={{ p: 2, minWidth: 150 }}>
      {/* Target handle receives connections from previous nodes */}
      <Handle type="target" position={Position.Top} />
      {/* Source handle connects this node to the next one */}
      <Handle type="source" position={Position.Bottom} />
      <Typography variant="subtitle1">Knowledge Base</Typography>
      <Typography variant="body2">{data?.documents?.length || 0} documents</Typography>
    </Paper>
  );
}

export function LLMEngineNode({ data }: NodeProps<{ model: string }>) {
  return (
    <Paper sx={{ p: 2, minWidth: 150 }}>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <Typography variant="subtitle1">LLM Engine</Typography>
      <Typography variant="body2">Model: {data?.model || 'GPT-3.5'}</Typography>
    </Paper>
  );
}

export function OutputNode({ data }: NodeProps<{ format: string }>) {
  return (
    <Paper sx={{ p: 2, minWidth: 150 }}>
      <Handle type="target" position={Position.Top} />
      <Typography variant="subtitle1">Output</Typography>
      <Typography variant="body2">{data?.format || 'Chat Interface'}</Typography>
    </Paper>
  );
}

// Export a nodeTypes object so other modules (React Flow) can import all node
// renderers in a single import if desired.
export const nodeTypes = {
  userQuery: UserQueryNode,
  knowledgeBase: KnowledgeBaseNode,
  llmEngine: LLMEngineNode,
  output: OutputNode,
};