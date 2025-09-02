import { useState } from 'react';
import './TodoApp.css';

//Salvar itens localStorage 
// carregar eles com useEffect
// deletar itens com uma função e evento





const TodoApp = () => {
  // lista de tarefas
  const [todos, setTodos] = useState([]);

  // estado de texto da tarefa
  const [inputValue, setInputValue] = useState("");

  // adiciona tarefa
  const handleSubmit = (e) => {
    e.preventDefault();

    // só continua se tiver texto
    if (inputValue.trim() === '') return;

    const newTodo = {
      id: Date.now(),
      text: inputValue
    };

    // adiciona a nova tarefa no array
    setTodos((prevTodos) => [...prevTodos, newTodo]);

    // limpa o input
    setInputValue('');
  };

  return (
    <div className="app-container">
      <h1 className="title">Lista de Tarefas</h1>

      {/* Form para adicionar Tarefas */}
      <form onSubmit={handleSubmit} className='form-container'>
        <input 
          type="text" 
          className='input-field'
          placeholder="Adicione uma Tarefa..." 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="add-button">
          Adicionar
        </button>
      </form>

      {/* Lista de Tarefas */}
      {todos.length === 0 ? (
        <p className="empty">Não há Tarefas.</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              {todo.text}
              <button className='delete-button'>Excluir</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoApp;
