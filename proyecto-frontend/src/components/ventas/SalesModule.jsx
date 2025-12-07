import { useState } from 'react';
import SalesForm from './SalesForm';
import SalesTable from './SalesTable';
import FlashMessage from '../FlashMessage';
import '../styles/sales.css';

export default function SalesModule() {
  const [ventas, setVentas] = useState([
    { id: '1', documento: '1022434517', codigo: '1028', cantidad: 2, precio: 35000, total: 70000, fecha: '2025-11-30' },
    { id: '2', documento: '1022434517', codigo: '1027', cantidad: 3, precio: 15000, total: 45000, fecha: '2025-11-30' },
  ]);
  const [flash, setFlash] = useState('');
  const [error, setError] = useState('');

  const handleCreate = (nuevaVenta) => {
    setVentas((prev) => [nuevaVenta, ...prev]);
    setFlash('Venta registrada correctamente.');
    setError('');
  };

  return (
    <section className="sales-module">
      <h2>GESTIÓN DE VENTAS</h2>
      <FlashMessage flash={flash} error={error} onClose={() => { setFlash(''); setError(''); }} />
      <SalesForm onCreate={handleCreate} />
      <h3>Historial de ventas</h3>
      <SalesTable ventas={ventas} />
    </section>
  );
}