import { useState } from 'react';
import ClientForm from './ClientForm';
import ClientTable from './ClientTable';
import FlashMessage from '../FlashMessage';
import '../styles/clients.css';

export default function ClientModule() {
  const [clientes, setClientes] = useState([
    { documento: '1022434517', nombre: 'Jair Rodriguez', correo: 'jairsrm@hotmail.com', telefono: '3204461182' },
    { documento: '123456', nombre: 'Otto Ortiz', correo: 'otto@gmail.com', telefono: '3201234567' },
  ]);
  const [editing, setEditing] = useState(null);
  const [flash, setFlash] = useState('');
  const [error, setError] = useState('');

  const handleCreate = (nuevo) => {
    const existe = clientes.some((c) => c.documento === nuevo.documento);
    if (existe) { setError(`El cliente ${nuevo.documento} ya existe.`); return; }
    setClientes((prev) => [nuevo, ...prev]);
    setFlash('Cliente registrado correctamente.');
    setError('');
  };

  const handleUpdate = (actualizado) => {
    setClientes((prev) => prev.map((c) => (c.documento === actualizado.documento ? actualizado : c)));
    setEditing(null);
    setFlash('Cliente actualizado correctamente.');
    setError('');
  };

  const handleEdit = (documento) => {
    const cliente = clientes.find((c) => c.documento === documento);
    if (!cliente) { setError('Cliente no encontrado.'); return; }
    setEditing(cliente);
  };

  return (
    <section className="client-module">
      <h2>MÓDULO CLIENTES</h2>
      <FlashMessage flash={flash} error={error} onClose={() => { setFlash(''); setError(''); }} />
      <ClientForm initialValues={editing} onCreate={handleCreate} onUpdate={handleUpdate} onCancel={() => setEditing(null)} />
      <h3>Clientes registrados</h3>
      <ClientTable clientes={clientes} onEdit={handleEdit} />
    </section>
  );
}
