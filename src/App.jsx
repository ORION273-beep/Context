
import React from 'react';
import { Container, Typography, Paper, TextField, Button } from '@mui/material';
import { TodoProvider, TodoContext } from './context/TodoContext.jsx';
import { AddTodoForm } from './components/AddTodoForm.jsx';
import { TodoList } from './components/TodoList.jsx';

const SearchAndSort = () => {
  const { handleSearchChange, sortAlphabetical, toggleSort } = React.useContext(TodoContext);

  return (
    <>
      <TextField
        label="Поиск по фразе"
        onChange={handleSearchChange}
        fullWidth
        variant="outlined"
        size="small"
        sx={{ mb: 2 }}
      />

      <Button variant="outlined" onClick={toggleSort} fullWidth sx={{ mb: 2 }}>
        {sortAlphabetical
          ? 'Отключить сортировку по алфавиту'
          : 'Включить сортировку по алфавиту'}
      </Button>
    </>
  );
};

const AppContent = () => {
  return (
    <Container maxWidth="sm" sx={{ mt: 3 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Список дел (JSON Server)
        </Typography>
        <AddTodoForm />
        <SearchAndSort />
        <TodoList />
      </Paper>
    </Container>
  );
};

export const App = () => {
  return (
    <TodoProvider>
      <AppContent />
    </TodoProvider>
  );
};
