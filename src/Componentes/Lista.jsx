import { useState } from 'react';

export default function Lista() {
  const [tasks, setTasks] = useState([
    'Revisar proyecto ONPE',
    'Clase de 9no ciclo',
  ]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, input.trim()]);
      setInput('');
    }
  };

  const removeTask = (taskIndex) => {
    setTasks(tasks.filter((_, index) => index !== taskIndex));
  };

  return (
    <section className="tarjeta">
      <h2>Actividades</h2>

      <div className="formulario-tareas">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="entrada-tarea"
          placeholder="Nueva tarea"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              addTask();
            }
          }}
        />
        <button onClick={addTask} className="boton" type="button">
          Agregar
        </button>
      </div>

      <ul className="lista-tareas">
        {tasks.map((task, i) => (
          <li key={`${task}-${i}`} className="item-tarea">
            <span>{task}</span>
            <button
              type="button"className="boton boton-eliminar"onClick={() => removeTask(i)}> Eliminar</button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && <p>No hay tareas pendientes.</p>}
    </section>
  );
}
