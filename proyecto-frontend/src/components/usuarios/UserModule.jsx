import { useState } from 'react';
import UserForm from './UserForm';
import UserTable from './UserTable';
import FlashMessage from '../FlashMessage';
import '../styles/users.css';

export default function UserModule() {
  const [usuarios, setUsuarios] = useState([
    { id: 'U001', usuario: 'admin', rol: 'Administrador' },
    { id: 'U002', usuario: 'jair', rol: 'Operador' },
  ]);
  const [editing, setEditing] = useState(null);
  const [flash, setFlash] = useState('');
  const [error, setError] = useState('');

  const handleCreate = (nuevo) => {
    const existe = usuarios.some((u) => u.id === nuevo.id);
    if (existe) { setError(`El usuario ${nuevo.id} ya existe.`); return; }
    setUsuarios((prev) => [nuevo, ...prev]);
    setFlash('Usuario registrado correctamente.');
    setError('');
  };

  const handleUpdate = (actualizado) => {
    setUsuarios((prev) => prev.map((u) => (u.id === actualizado.id ? actualizado : u)));
    setEditing(null);
    setFlash('Usuario actualizado correctamente.');
    setError('');
  };

  const handleEdit = (id) => {
    const usuario = usuarios.find((u) => u.id === id);
    if (!usuario) { setError('Usuario no encontrado.'); return; }
    setEditing(usuario);
  };

  return (
    <section className="user-module">
      <h2>CONTROL DE ACCESOS</h2>
      <FlashMessage flash={flash} error={error} onClose={() => { setFlash(''); setError(''); }} />
      <UserForm initialValues={editing} onCreate={handleCreate} onUpdate={handleUpdate} onCancel={() => setEditing(null)} />
      <h3>Lista de funcionarios</h3>
      <UserTable usuarios={usuarios} onEdit={handleEdit} />
    </section>
  );
}
