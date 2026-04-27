import { useEffect, useState } from 'react';

export default function Tipocambio() {
  const [exchange, setExchange] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function cargarTipoCambio() {
      try {
        const response = await fetch('https://open.er-api.com/v6/latest/USD');

        if (!response.ok) {
          throw new Error('No se pudo consultar el tipo de cambio.');
        }

        const json = await response.json();

        if (!json.rates?.PEN) {
          throw new Error('La API no devolvio el valor de PEN.');
        }

        setExchange(json.rates.PEN);
      } catch (err) {
        setError(err.message);
      }
    }

    cargarTipoCambio();
  }, []);

  return (
    <section className="tarjeta">
      <h2>Tipo de cambio</h2>
      <p className="subtitulo">USD a PEN</p>

      {error && <p className="error">{error}</p>}
      {!error && exchange === null && <p>Cargando tipo de cambio...</p>}
      {exchange !== null && <p>1 USD = S/ {exchange.toFixed(3)}</p>}
    </section>
  );
}
