import './App.css';
import Clima from './Componentes/Clima';
import Lista from './Componentes/Lista';
import Tipocambio from './Componentes/Tipocambio';

function App() {
  return (
    <div className="aplicacion">
      <header className="encabezado">
        <h1>Panel de Control</h1>
        <p>Clima, tipo de cambio y lista de tareas</p>
      </header>

      <div className="panel-cuadricula">
        <Clima />
        <Lista />
        <Tipocambio />
      </div>
    </div>
  );
}

export default App;
