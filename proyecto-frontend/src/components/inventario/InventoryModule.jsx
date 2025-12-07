import { useState } from 'react';
import InventoryForm from './InventoryForm';
import InventoryTable from './InventoryTable';
import FlashMessage from '../FlashMessage';
import '../styles/inventory.css';

export default function InventoryModule() {
  const [inventario, setInventario] = useState([
    { codigo: '1028', nombre: 'Ladrillo madera divisorio', cantidad: 10, precio: 35000, fecha: '2025-11-30' },
    { codigo: '1027', nombre: 'Prueba', cantidad: 3, precio: 15000, fecha: '2025-11-30' },
  ]);
  const [editing, setEditing] = useState(null);
  const [flash, setFlash] = useState('');
  const [error, setError] = useState('');

  const handleCreate = (nuevo) => {
    const existe = inventario.some((p) => p.codigo === nuevo.codigo);
    if (existe) { setError(`El producto ${nuevo.codigo} ya existe.`); return; }
    setInventario((prev) => [nuevo, ...prev]);
    setFlash('Producto guardado correctamente.');
    setError('');
  };

  const handleUpdate = (actualizado) => {
    setInventario((prev) => prev.map((p) => (p.codigo === actualizado.codigo ? actualizado : p)));
    setEditing(null);
    setFlash('Producto actualizado correctamente.');
    setError('');
  };

  const handleEdit = (codigo) => {
    const producto = inventario.find((p) => p.codigo === codigo);
    if (!producto) { setError('Producto no encontrado.'); return; }
    setEditing(producto);
  };

  return (
    <section className="inventory-module">
      <h2>GESTIÓN DE INVENTARIO</h2>
      <FlashMessage flash={flash} error={error} onClose={() => { setFlash(''); setError(''); }} />
      <InventoryForm initialValues={editing} onCreate={handleCreate} onUpdate={handleUpdate} onCancel={() => setEditing(null)} />
      <h3>Productos registrados</h3>
      <InventoryTable productos={inventario} onEdit={handleEdit} />
    </section>
  );
}
