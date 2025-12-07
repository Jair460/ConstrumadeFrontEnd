import { useState } from 'react';
import PropTypes from 'prop-types';

export default function SalesForm({ onCreate }) {
  const [id, setId] = useState('');
  const [documento, setDocumento] = useState('');
  const [codigo, setCodigo] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [precio, setPrecio] = useState('');
  const [total, setTotal] = useState('');
  const [fecha, setFecha] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!id || !documento || !codigo || !cantidad || !precio || !total || !fecha) return;
    const payload = { id, documento, codigo, cantidad: Number(cantidad), precio: Number(precio), total: Number(total), fecha };
    onCreate(payload);
    setId(''); setDocumento(''); setCodigo(''); setCantidad(''); setPrecio(''); setTotal(''); setFecha('');
  };

  return (
    <form className="sales-form" onSubmit={handleSubmit}>
      <label>ID</label>
      <input type="text" value={id} onChange={(e) => setId(e.target.value)} required />

      <label>Documento</label>
      <input type="text" value={documento} onChange={(e) => setDocumento(e.target.value)} required />

      <label>Producto</label>
      <input type="text" value={codigo} onChange={(e) => setCodigo(e.target.value)} required />

      <label>Cantidad</label>
      <input type="number" min="1" value={cantidad} onChange={(e) => setCantidad(e.target.value)} required />

      <label>Precio unitario</label>
      <input type="number" value={precio} onChange={(e) => setPrecio(e.target.value)} required />

      <label>Total</label>
      <input type="number" value={total} onChange={(e) => setTotal(e.target.value)} required />

      <label>Fecha</label>
      <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required />

      <div className="form-actions">
        <button type="submit">Registrar</button>
        <button type="button" onClick={() => alert('Regresando...')}>Regresar</button>
        <button type="button" onClick={() => { setId(''); setDocumento(''); setCodigo(''); setCantidad(''); setPrecio(''); setTotal(''); setFecha(''); }}>Cancelar</button>
      </div>
    </form>
  );
}

SalesForm.propTypes = {
  onCreate: PropTypes.func.isRequired,
};
