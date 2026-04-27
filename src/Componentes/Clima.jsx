import { useEffect, useState } from 'react';

export default function Clima() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function cargarClima() {
      try {
        const response = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=-12.12&longitude=-77.03&current=temperature_2m,wind_speed_10m,relative_humidity_2m,weather_code&timezone=auto'
        );

        if (!response.ok) {
          throw new Error('No se pudo consultar el clima.');
        }

        const json = await response.json();
        setData(json.current);
      } catch (err) {
        setError(err.message);
      }
    }

    cargarClima();
  }, []);

  const estados = {
    0: 'Despejado',
    1: 'Mayormente despejado',
    2: 'Parcialmente nublado',
    3: 'Nublado',
    45: 'Neblina',
    48: 'Neblina intensa',
    51: 'Llovizna ligera',
    53: 'Llovizna moderada',
    55: 'Llovizna fuerte',
    61: 'Lluvia ligera',
    63: 'Lluvia moderada',
    65: 'Lluvia intensa',
  };

  return (
    <section className="tarjeta">
      <h2>Clima</h2>
      <p className="subtitulo">Miraflores</p>

      {error && <p className="error">{error}</p>}
      {!error && !data && <p>Cargando clima...</p>}

      {data && (
        <div className="datos-simples">
          <p>Temperatura: {data.temperature_2m}°C</p>
          <p>Estado: {estados[data.weather_code] || 'Condicion variable'}</p>
          <p>Humedad: {data.relative_humidity_2m}%</p>
          <p>Viento: {data.wind_speed_10m} km/h</p>
        </div>
      )}
    </section>
  );
}
