import React from 'react';
import { Box, Paper, Typography, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

interface ConfigurationPanelProps {
  selectedNode: any;
  onUpdate: (node: any) => void;
}

const ConfigurationPanel: React.FC<ConfigurationPanelProps> = ({ selectedNode, onUpdate }) => {
  if (!selectedNode) {
    return (
      <Paper sx={{ width: 300, p: 2 }}>
        <Typography variant="subtitle1">Select a node to configure</Typography>
      </Paper>
    );
  }

  const handleChange = (field: string, value: any) => {
    onUpdate({
      ...selectedNode,
      data: {
        ...selectedNode.data,
        [field]: value,
      },
    });
  };

  return (
    <Paper sx={{ width: 300, p: 2 }}>
      <Typography variant="h6" gutterBottom>
        {selectedNode.type} Configuration
      </Typography>

      {selectedNode.type === 'userQuery' && (
        <TextField
          fullWidth
          label="Default Prompt"
          value={selectedNode.data?.prompt || ''}
          onChange={(e) => handleChange('prompt', e.target.value)}
          margin="normal"
        />
      )}

      {selectedNode.type === 'knowledgeBase' && (
        <Box>
          <Typography variant="body2" gutterBottom>
            {selectedNode.data?.documents?.length || 0} documents loaded
          </Typography>
        </Box>
      )}

      {selectedNode.type === 'llmEngine' && (
        <FormControl fullWidth margin="normal">
          <InputLabel>Model</InputLabel>
          <Select
            value={selectedNode.data?.model || 'gpt-3.5-turbo'}
            onChange={(e) => handleChange('model', e.target.value)}
          >
            <MenuItem value="gpt-3.5-turbo">GPT-3.5 Turbo</MenuItem>
            <MenuItem value="gemini-pro">Gemini Pro</MenuItem>
          </Select>
        </FormControl>
      )}

      {selectedNode.type === 'output' && (
        <FormControl fullWidth margin="normal">
          <InputLabel>Output Format</InputLabel>
          <Select
            value={selectedNode.data?.format || 'chat'}
            onChange={(e) => handleChange('format', e.target.value)}
          >
            <MenuItem value="chat">Chat Interface</MenuItem>
            <MenuItem value="structured">Structured Output</MenuItem>
          </Select>
        </FormControl>
      )}
    </Paper>
  );
};

export default ConfigurationPanel;