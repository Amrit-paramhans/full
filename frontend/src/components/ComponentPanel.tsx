import React from 'react';
import { Paper, Typography, List, ListItem, ListItemText } from '@mui/material';

const ComponentPanel = () => {
  const components = [
    { type: 'userQuery', label: 'User Query' },
    { type: 'knowledgeBase', label: 'Knowledge Base' },
    { type: 'llmEngine', label: 'LLM Engine' },
    { type: 'output', label: 'Output' },
  ];

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <Paper sx={{ width: 240, p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Components
      </Typography>
      <List>
        {components.map((component) => (
          <ListItem
            key={component.type}
            draggable
            onDragStart={(e) => onDragStart(e, component.type)}
            sx={{
              cursor: 'move',
              '&:hover': {
                backgroundColor: 'action.hover',
              },
            }}
          >
            <ListItemText primary={component.label} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default ComponentPanel;