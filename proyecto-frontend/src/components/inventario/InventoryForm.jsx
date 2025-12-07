import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

export default function InventoryForm({ initialValues, onCreate, onUpdate, onCancel }) {
  const [codigo, setCodigo] = useState('');
  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [precio, setPrecio] = useState('');
  const [fecha, setFecha] = useState('');

  useEffect(() => {
    if (initialValues) {
      setCodigo(initialValues.codigo);
      setNombre(initialValues.nombre);
      setCantidad(initialValues.cantidad);
      setPrecio(initialValues.precio);
      setFecha(initialValues.fecha);
    } else {
      setCodigo(''); setNombre(''); setCantidad(''); setPrecio(''); setFecha('');
    }
  }, [initialValues]);

  const isEditing = Boolean(initialValues);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!codigo || !nombre || !cantidad || !precio || !fecha) return;
    const payload = { codigo, nombre, cantidad: Number(cantidad), precio: Number(precio), fecha };
    if (isEditing) onUpdate(payload);
    else onCreate(payload);
  };

  return (
    <form className="inventory-form" onSubmit={handleSubmit}>
      <label>Código</label>
      <input type="text" value={codigo} onChange={(e) => setCodigo(e.target.value)} required readOnly={isEditing} />
      <label>Nombre</label>
      <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
      <label>Cantidad</label>
      <input type="number" value={cantidad} onChange={(e) => setCantidad(e.target.value)} required />
      <label>Precio</label>
      <input type="number" value={precio} onChange={(e) => setPrecio(e.target.value)} required />
      <label>Fecha</label>
      <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} required />
      <div className="form-actions">
        <button type="submit">Guardar</button>
        <button type="button" onClick={() => alert('Regresando...')}>Regresar</button>
        <button type="button" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}

InventoryForm.propTypes = {
  initialValues: PropTypes.object,
  onCreate: PropTypes.func.isRequired,
  onUpdate: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};
