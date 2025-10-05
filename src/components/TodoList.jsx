import { TodoItem } from './TodoItem';
import styles from '../styles/TodoList.module.css';

export const TodoList = ({ todos, search, sortByAlpha }) => {
  const filteredTodos = todos
    .filter(todo =>
      todo.title.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (!sortByAlpha) return 0;
      return a.title.localeCompare(b.title);
    });

  return (
    <div className={styles.todosList}>
      {filteredTodos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
        />
      ))}
    </div>
  );
};
