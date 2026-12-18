// Componente React · Árbol de Navidad con luces que se encienden al pulsarlas.
// Usa useState para guardar qué luces están encendidas.
import { useState } from 'react';
import './Arbol.css';

// Posición (x, y) y color de cada luz
const LUCES = [
  { x: 150, y: 80, color: '#f4c95d' },
  { x: 128, y: 125, color: '#e8545d' },
  { x: 174, y: 125, color: '#7fd6c2' },
  { x: 110, y: 190, color: '#8ec5ff' },
  { x: 190, y: 190, color: '#f4c95d' },
  { x: 150, y: 215, color: '#e8545d' },
  { x: 100, y: 255, color: '#7fd6c2' },
  { x: 200, y: 255, color: '#8ec5ff' },
];

export default function Arbol({ mensaje }) {
  // Lista de true/false: una posición por cada luz
  const [encendidas, setEncendidas] = useState(LUCES.map(() => false));

  const cuantas = encendidas.filter((e) => e).length;

  // Cambia solo la luz pulsada
  function alternar(indice) {
    setEncendidas(encendidas.map((valor, i) => (i === indice ? !valor : valor)));
  }

  // Pone todas las luces a true o a false
  function ponerTodas(valor) {
    setEncendidas(LUCES.map(() => valor));
  }

  return (
    <div className="arbol">
      <svg viewBox="0 0 300 340" aria-label="Árbol de Navidad">
        <polygon className="copa" points="150,40 95,140 205,140" />
        <polygon className="copa" points="150,90 80,210 220,210" />
        <polygon className="copa" points="150,150 60,290 240,290" />
        <rect className="tronco" x="132" y="290" width="36" height="45" />
        <polygon
          className="estrella"
          points="150,6 156,22 173,22 159,32 165,48 150,38 135,48 141,32 127,22 144,22"
        />

        {LUCES.map((luz, i) => (
          <circle
            key={i}
            className={encendidas[i] ? 'luz encendida' : 'luz'}
            style={{ '--color': luz.color }}
            cx={luz.x}
            cy={luz.y}
            r="9"
            onClick={() => alternar(i)}
          />
        ))}
      </svg>

      <div className="botones">
        <button className="boton" onClick={() => ponerTodas(true)}>
          Encender todas
        </button>
        <button className="boton" onClick={() => ponerTodas(false)}>
          Apagar todas
        </button>
      </div>

      <p>{cuantas === LUCES.length ? mensaje : `${cuantas} de ${LUCES.length} luces encendidas`}</p>
    </div>
  );
}
