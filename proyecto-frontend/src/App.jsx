import { useState } from 'react';
import InventoryModule from './components/inventario/InventoryModule';
import ClientModule from './components/clientes/ClientModule';
import UserModule from './components/usuarios/UserModule';
import ServiceModule from './components/servicios/ServiceModule'; // 

export default function App() {
  const [active, setActive] = useState('inventario');

  const renderModule = () => {
    switch (active) {
      case 'inventario': return <InventoryModule />;
      case 'clientes': return <ClientModule />;
      case 'usuarios': return <UserModule />;
      case 'servicios': return <ServiceModule />; 
      default: return null;
    }
  };

  return (
    <main>
      <h1>Plataforma de gestión</h1>
      <nav style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <button onClick={() => setActive('inventario')}>Inventario</button>
        <button onClick={() => setActive('clientes')}>Clientes</button>
        <button onClick={() => setActive('usuarios')}>Usuarios</button>
        <button onClick={() => setActive('servicios')}>Servicios/Ventas</button> {/* 👈 nuevo */}
      </nav>
      {renderModule()}
    </main>
  );
}
