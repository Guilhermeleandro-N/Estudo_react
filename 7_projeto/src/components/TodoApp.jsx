import React from 'react'
import {useState} from 'react';
import './TodoApp.css';
const TodoApp = () => {
  // Desafios
  // salvar itens localStorage
  // carregar eles com useEffect
  // deletar itens com uma função


  // lista de tarefas
  const [todos, setTodos]= useState([]);

  // estado de texto da tarefa
  const [inputValue, setInputValue] = useState();

  // adicionar tarefa
  const handleSubmit = (e) => {
    e.preventDefault();

    if (inputValue.trim() !== ''){
      const newTodo = {
        id: Date.now(),
        text: inputValue,
      };
      setTodos((prevTodos) => [...prevTodos, newTodo]);

      setInputValue("");
    }

  };

  const removerItem = (idLi) => {
    const NovaLista = todos.filter(todo => todo.id != idLi);
    setTodos(NovaLista)
  }

  return (
    <div className="app-container"  >
      <h1 className='title' >Lista de tarefas</h1>
      {/* forma para adicionar tarefas*/}
      <form action="" onSubmit={handleSubmit} className='form-container'>
        <input type="text" 
        placeholder='Adicione uma tarefa...' 
        value={inputValue}
        onChange={(e)=> setInputValue(e.target.value)} // não entendi
        className='input-field'
        />
        <button type="submmit" className="add-button" >Adicionar</button>
      </form>
      {/* Lista de tarefas*/}
      {todos.length === 0 && <p className="empty" >Não há tarefas</p>}


      <ul className='todo-list'  >
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item" >
            {todo.text}
            <button className='delete-button' onClick={()=>removerItem(todo.id)}>Excluir</button>
          </li>
        )

        ) }
      </ul>
 

    </div>
  )
}

export default TodoApp