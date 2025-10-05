import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styles from '../styles/TaskPage.module.css';

export const TaskPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState(null);
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    fetch(`http://localhost:3000/todos/${id}`)
      .then(response => response.json())
      .then(data => {
        setTodo(data);
        setEditText(data.title);
      });
  }, [id]);

  const updateTodo = () => {
    fetch(`http://localhost:3000/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: editText })
    })
      .then(() => {
        setTodo({ ...todo, title: editText });
        setEditing(false);
      });
  };

  const deleteTodo = () => {
    fetch(`http://localhost:3000/todos/${id}`, {
      method: 'DELETE'
    }).then(() => navigate('/'));
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  if (!todo) return <div>Загрузка...</div>;

  return (
    <div className={styles.taskPage}>
      <button onClick={handleGoBack} className={styles.backButton}>
        ← Назад
      </button>

      <div className={styles.taskContent}>
        {editing ? (
          <div className={styles.editMode}>
            <textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className={styles.editTextarea}
              rows="4"
            />
            <div className={styles.editActions}>
              <button onClick={updateTodo} className={styles.saveButton}>
                Сохранить
              </button>
              <button
                onClick={() => setEditing(false)}
                className={styles.cancelButton}
              >
                Отмена
              </button>
            </div>
          </div>
        ) : (
          <div className={styles.viewMode}>
            <h1 className={styles.taskTitle}>Задача</h1>
            <p className={styles.taskText}>{todo.title}</p>
            <div className={styles.taskActions}>
              <button
                onClick={() => setEditing(true)}
                className={styles.editButton}
              >
                Редактировать
              </button>
              <button
                onClick={deleteTodo}
                className={styles.deleteButton}
              >
                Удалить
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
