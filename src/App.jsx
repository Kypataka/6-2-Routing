import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TodoList, TodoForm, Search, SortButton } from './components';
import { TaskPage } from './components/TaskPage';
import { NotFoundPage } from './components/NotFoundPage';
import styles from './styles/App.module.css';

export const App = () => {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState('');
  const [sortByAlpha, setSortByAlpha] = useState(false);

  useEffect(() => {
	console.warn('App mounted - fetching todos...')
    fetchTodos();
  }, []);

  const fetchTodos = () => {
    fetch('http://localhost:3000/todos')
      .then(response => response.json())
      .then(data => setTodos(data));
  };

  return (
    <Router>
      <div className={styles.app}>
        <Routes>
          <Route path="/" element={
            <div className={styles.todoContainer}>
              <h1 className={styles.todoTitle}>Список дел</h1>

              <Search search={search} setSearch={setSearch} />
              <TodoForm onTodoAdded={fetchTodos} />
              <SortButton sortByAlpha={sortByAlpha} setSortByAlpha={setSortByAlpha} />

              <TodoList
                todos={todos}
                search={search}
                sortByAlpha={sortByAlpha}
                onTodoUpdated={fetchTodos}
              />
            </div>
          } />

          <Route path="/task/:id" element={<TaskPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </Router>
  );
};
