import { useState, useCallback } from 'react';
import type { MouseEvent } from 'react';
// Line 3: Combine ReactFlow and all named components/hooks from the library
import ReactFlow, {
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
 } from 'reactflow';
// FIX 1: The 'import type' for reactflow types is correctly placed here.
import type { Connection, Edge, Node } from 'reactflow'; 
import 'reactflow/dist/style.css';
import { Box, Paper, Button } from '@mui/material';
import ComponentPanel from './ComponentPanel';
import ConfigurationPanel from './ConfigurationPanel';
import { UserQueryNode, KnowledgeBaseNode, LLMEngineNode, OutputNode } from './CustomNodes';

// Define API URL from environment variable injected by Vite/Docker
// NOTE: This uses the environment variable VITE_API_API_URL which is set in your docker-compose.yml
const API_URL = import.meta.env.VITE_API_API_URL || 'http://localhost:8000'; 

const nodeTypes = {
  userQuery: UserQueryNode,
  knowledgeBase: KnowledgeBaseNode,
  llmEngine: LLMEngineNode,
  output: OutputNode,
};

function WorkflowBuilder() {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node[]>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge[]>([]);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds: Edge[]) => addEdge(connection, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((_event: MouseEvent, node: Node) => {
    setSelectedNode(node);
  }, []);

  const handleValidate = async () => {
    try {
      // FIX 2: Use dynamic API_URL for fetch request
      const url = `${API_URL}/api/workflow/validate`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
      });
      const data = await response.json();
      if (response.ok) {
        alert('Workflow is valid!');
      } else {
        alert(`Validation failed: ${data.detail}`);
      }
    } catch (error) {
      // It's helpful to log the actual error for debugging
      console.error("Validation Error:", error); 
      alert('Error validating workflow');
    }
  };

  return (
    // Set position: 'relative' on the container to anchor the absolute button
    <Box sx={{ display: 'flex', height: '80vh', position: 'relative' }}> 
      <ComponentPanel />
      
      <Box sx={{ flex: 1, mx: 2 }}>
        <Paper sx={{ height: '100%' }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            nodeTypes={nodeTypes}
          >
            <Background />
            <Controls />
          </ReactFlow>
        </Paper>
      </Box>

      <ConfigurationPanel
        selectedNode={selectedNode}
        onUpdate={(updatedNode: Node) => {
          setNodes(nodes.map((n: Node) =>
            n.id === updatedNode.id ? updatedNode : n
          ));
        }}
      />

      {/* Button is correctly positioned absolutely inside the relative Box container */}
      <Button
        variant="contained"
        onClick={handleValidate}
        sx={{ position: 'absolute', bottom: 16, right: 16 }}
      >
        Validate Workflow
      </Button>
    </Box>
  );
}

export default WorkflowBuilder;