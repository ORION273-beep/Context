import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import debounce from 'lodash.debounce';

const API_URL = 'http://localhost:3001/todos';


const TodoContext = createContext(undefined);


export const useTodoContext = () => {
  const context = useContext(TodoContext);
  if (!context) throw new Error('useTodoContext must be used within TodoProvider');
  return context;
};

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');
  const [sortAlphabetical, setSortAlphabetical] = useState(false);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const { data } = await axios.get(API_URL);
    setTodos(data);
  };

  const addTodo = async () => {
    if (!newTodo.trim()) return;
    await axios.post(API_URL, { title: newTodo, completed: false });
    setNewTodo('');
    fetchTodos();
  };

  const updateTodo = async (id, updates) => {
    await axios.patch(`${API_URL}/${id}`, updates);
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTodos();
  };

  const startEdit = (id, title) => {
    setEditId(id);
    setEditText(title);
  };

  const saveEdit = async () => {
    if (editText.trim() && editId !== null) {
      await updateTodo(editId, { title: editText });
      setEditId(null);
      setEditText('');
    }
  };

  const debouncedSearch = useCallback(
    debounce((query) => setSearchQuery(query), 300),
    []
  );

  const handleSearchChange = (e) => {
    debouncedSearch(e.target.value);
  };

  const toggleSort = () => setSortAlphabetical(prev => !prev);

  const filteredTodos = todos
    .filter(todo => todo.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) =>
      sortAlphabetical
        ? a.title.localeCompare(b.title, undefined, { sensitivity: 'base' })
        : 0
    );

  const value = {
    todos: filteredTodos,
    newTodo,
    setNewTodo,
    searchQuery,
    sortAlphabetical,
    editId,
    editText,
    setEditText,
    addTodo,
    updateTodo,
    deleteTodo,
    startEdit,
    saveEdit,
    handleSearchChange,
    toggleSort,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export { TodoContext };
