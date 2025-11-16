
import React from 'react';
import { Box, TextField, Button } from '@mui/material';
import { useTodoContext } from '../context/TodoContext';

export const AddTodoForm = () => {
  const { newTodo, setNewTodo, addTodo } = useTodoContext();

  return (
    <Box display="flex" mb={2} gap={1}>
      <TextField
        label="Новое дело"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && addTodo()}
        fullWidth
        variant="outlined"
        size="small"
      />
      <Button variant="contained" onClick={addTodo}>
        Добавить
      </Button>
    </Box>
  );
};
