import { useState } from 'react';
import PropTypes from 'prop-types';

export default function ServiceForm({ onRegisterService, onRegisterSale }) {
  const [documento, setDocumento] = useState('');
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [tipo, setTipo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [codigo, setCodigo] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [precio, setPrecio] = useState('');
  const [total, setTotal] = useState('');
  const [fecha, setFecha] = useState('');

  const handleServiceSubmit = () => {
    const nuevo = {
      id: Date.now().toString(),
      documento,
      tipo,
      descripcion,
      fecha,
    };
    onRegisterService(nuevo);
  };

  const handleSaleSubmit = () => {
    const nuevaVenta = {
      id: Date.now().toString(),
      documento,
      codigo,
      cantidad: Number(cantidad),
      precio: Number(precio),
      total: Number(total),
      fecha,
    };
    onRegisterSale(nuevaVenta);
  };

  return (
    <form className="service-form">
      <label>Documento</label>
      <input type="text" value={documento} onChange={(e) => setDocumento(e.target.value)} required />
      <button type="button" onClick={() => alert(`Buscando documento ${documento}...`)}>Buscar</button>

      <label>Nombre</label>
      <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} />

      <label>Correo</label>
      <input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} />

      <label>Teléfono</label>
      <input type="text" value={telefono} onChange={(e) => setTelefono(e.target.value)} />

      <label>Tipo de solicitud</label>
      <select value={tipo} onChange={(e) => setTipo(e.target.value)} required>
        <option value="">Seleccione</option>
        <option value="Asesoría">Asesoría</option>
        <option value="Venta">Venta</option>
      </select>

      {tipo === 'Asesoría' && (
        <>
          <label>Describa la necesidad</label>
          <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
          <div className="form-actions">
            <button type="button" onClick={handleServiceSubmit}>Registrar</button>
            <button type="button" onClick={() => alert('Regresando...')}>Regresar</button>
            <button type="button" onClick={() => {
              setDocumento(''); setNombre(''); setCorreo(''); setTelefono('');
              setTipo(''); setDescripcion('');
            }}>Cancelar</button>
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
          <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required />

          <div className="form-actions">
            <button type="button" onClick={handleSaleSubmit}>Registrar</button>
            <button type="button" onClick={() => alert('Regresando...')}>Regresar</button>
            <button type="button" onClick={() => {
              setDocumento(''); setNombre(''); setCorreo(''); setTelefono('');
              setTipo(''); setCodigo(''); setCantidad(''); setPrecio(''); setTotal(''); setFecha('');
            }}>Cancelar</button>
          </div>
        </>
      )}
    </form>
  );
}

ServiceForm.propTypes = {
  onRegisterService: PropTypes.func.isRequired,
  onRegisterSale: PropTypes.func.isRequired,
};
