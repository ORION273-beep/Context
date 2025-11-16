
import React from 'react';
import {
  ListItem,
  ListItemIcon,
  Checkbox,
  ListItemText,
  IconButton,
  Stack,
  Box,
  TextField,
  Button,
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import { useTodoContext } from '../context/TodoContext';

export const TodoItem = ({ todo }) => {
  const {
    editId,
    editText,
    setEditText,
    startEdit,
    saveEdit,
    updateTodo,
    deleteTodo,
  } = useTodoContext();

  const isEditing = editId === todo.id;

  return (
    <ListItem
      divider
      secondaryAction={
        <Stack direction="row" spacing={0.5}>
          <IconButton onClick={() => startEdit(todo.id, todo.title)}>
            <Edit />
          </IconButton>
          <IconButton onClick={() => deleteTodo(todo.id)}>
            <Delete />
          </IconButton>
        </Stack>
      }
    >
      <ListItemIcon>
        <Checkbox
          checked={todo.completed}
          onChange={(e) => updateTodo(todo.id, { completed: e.target.checked })}
        />
      </ListItemIcon>

      {isEditing ? (
        <Box display="flex" flexGrow={1} gap={1}>
          <TextField
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
            fullWidth
            size="small"
            autoFocus
          />
          <Button onClick={saveEdit} size="small">
            Сохранить
          </Button>
        </Box>
      ) : (
        <ListItemText
          primary={todo.title}
          sx={{
            textDecoration: todo.completed ? 'line-through' : 'none',
            opacity: todo.completed ? 0.6 : 1,
          }}
        />
      )}
    </ListItem>
  );
};
