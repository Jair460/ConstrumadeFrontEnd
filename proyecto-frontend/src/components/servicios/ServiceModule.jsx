import { useState } from 'react';
import '../styles/services.css';

export default function ServiceModule() {
  const [tipo, setTipo] = useState('');
  const [documento, setDocumento] = useState('');
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [codigo, setCodigo] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [precio, setPrecio] = useState('');
  const [total, setTotal] = useState('');
  const [fecha, setFecha] = useState('');
  const [servicios, setServicios] = useState([]);
  const [ventas, setVentas] = useState([]);

  const registrarServicio = () => {
    const nuevo = {
      id: Date.now().toString(),
      documento,
      tipo,
      descripcion,
      fecha,
    };
    setServicios((prev) => [nuevo, ...prev]);
    limpiar();
  };

  const registrarVenta = () => {
    const nueva = {
      id: Date.now().toString(),
      documento,
      codigo,
      cantidad: Number(cantidad),
      precio: Number(precio),
      total: Number(total),
      fecha,
    };
    setVentas((prev) => [nueva, ...prev]);
    limpiar();
  };

  const limpiar = () => {
    setDocumento('');
    setNombre('');
    setCorreo('');
    setTelefono('');
    setTipo('');
    setDescripcion('');
    setCodigo('');
    setCantidad('');
    setPrecio('');
    setTotal('');
    setFecha('');
  };

  return (
    <section className="service-module">
      <h2>GESTIÓN DE SERVICIOS</h2>
      <form className="service-form">
        <label style={{ gridColumn: '1 / -1' }}>Documento</label>
        <div style={{ display: 'flex', gap: '8px', gridColumn: '1 / -1' }}>
          <input type="text" value={documento} onChange={(e) => setDocumento(e.target.value)} style={{ flex: 1 }} />
          <button type="button" onClick={() => alert(`Buscando documento ${documento}...`)}>Buscar</button>
        </div>

        <label>Nombre</label>
        <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} />

        <label>Correo</label>
        <input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} />

        <label>Teléfono</label>
        <input type="text" value={telefono} onChange={(e) => setTelefono(e.target.value)} />

        <label>Tipo de solicitud</label>
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="">Seleccione</option>
          <option value="Asesoría">Asesoría</option>
          <option value="Venta">Venta</option>
        </select>

        {tipo === 'Asesoría' && (
          <>
            <label>Describa la necesidad</label>
            <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
            <div className="form-actions">
              <button type="button" onClick={registrarServicio}>Registrar</button>
              <button type="button" onClick={() => alert('Regresando...')}>Regresar</button>
              <button type="button" onClick={limpiar}>Cancelar</button>
            </div>
          </>
        )}

        {tipo === 'Venta' && (
          <>
            <h4>Detalle de venta</h4>
            <label>Producto</label>
            <input type="text" value={codigo} onChange={(e) => setCodigo(e.target.value)} />
            <label>Cantidad</label>
            <input type="number" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
            <label>Precio unitario</label>
            <input type="number" value={precio} onChange={(e) => setPrecio(e.target.value)} />
            <label>Total</label>
            <input type="number" value={total} onChange={(e) => setTotal(e.target.value)} />
            <label>Fecha</label>
            <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
            <div className="form-actions">
              <button type="button" onClick={registrarVenta}>Registrar</button>
              <button type="button" onClick={() => alert('Regresando...')}>Regresar</button>
              <button type="button" onClick={limpiar}>Cancelar</button>
            </div>
          </>
        )}
      </form>

      <h3>Historial de servicios</h3>
      <div className="service-history">
        <div className="header">
          <div>ID</div>
          <div>Documento</div>
          <div>Tipo</div>
          <div>Descripción</div>
          <div>Fecha</div>
        </div>
        {servicios.map((s) => (
          <div className="row" key={s.id}>
            <div>{s.id}</div>
            <div>{s.documento}</div>
            <div>{s.tipo}</div>
            <div>{s.descripcion}</div>
            <div>{s.fecha}</div>
          </div>
        ))}
      </div>

      <h3>Historial de ventas</h3>
      <div className="sales-history">
        <div className="header">
          <div>ID</div>
          <div>Documento</div>
          <div>Código</div>
          <div>Cantidad</div>
          <div>Precio</div>
          <div>Total</div>
          <div>Fecha</div>
        </div>
        {ventas.map((v) => (
          <div className="row" key={v.id}>
            <div>{v.id}</div>
            <div>{v.documento}</div>
            <div>{v.codigo}</div>
            <div>{v.cantidad}</div>
            <div>${v.precio.toLocaleString()}</div>
            <div>${v.total.toLocaleString()}</div>
            <div>{v.fecha}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
