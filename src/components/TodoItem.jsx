import { Link } from 'react-router-dom';
import styles from '../styles/TodoItem.module.css';

export const TodoItem = ({ todo }) => {
  const displayText = todo.title.length > 50
    ? todo.title.substring(0, 50) + '...'
    : todo.title;

  return (
    <div className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}>
      <Link to={`/task/${todo.id}`} className={styles.todoLink}>
        <span className={styles.todoText}>{displayText}</span>
      </Link>
    </div>
  );
};
