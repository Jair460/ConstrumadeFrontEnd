import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

export default function ClientForm({ initialValues, onCreate, onUpdate, onCancel }) {
  const [documento, setDocumento] = useState('');
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');

  useEffect(() => {
    if (initialValues) {
      setDocumento(initialValues.documento);
      setNombre(initialValues.nombre);
      setCorreo(initialValues.correo);
      setTelefono(initialValues.telefono);
    } else {
      setDocumento('');
      setNombre('');
      setCorreo('');
      setTelefono('');
    }
  }, [initialValues]);

  const isEditing = Boolean(initialValues);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!documento || !nombre || !correo || !telefono) return;
    const payload = { documento, nombre, correo, telefono };
    if (isEditing) onUpdate(payload);
    else onCreate(payload);
  };

  return (
    <form className="client-form" onSubmit={handleSubmit}>
      <label style={{ gridColumn: '1 / -1' }}>Documento</label>
      <div style={{ display: 'flex', gap: '8px', gridColumn: '1 / -1' }}>
        <input
          type="text"
          value={documento}
          onChange={(e) => setDocumento(e.target.value)}
          required
          readOnly={isEditing}
          style={{ flex: 1 }}
        />
        <button type="button" onClick={() => alert(`Buscando cliente ${documento}...`)}>Buscar</button>
      </div>

      <label>Nombre</label>
      <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required />

      <label>Correo</label>
      <input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} required />

      <label>Teléfono</label>
      <input type="text" value={telefono} onChange={(e) => setTelefono(e.target.value)} required />

      <div className="form-actions">
        <button type="submit">{isEditing ? 'Actualizar' : 'Guardar'}</button>
        <button type="button" onClick={() => alert('Regresando...')}>Regresar</button>
        <button type="button" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}

ClientForm.propTypes = {
  initialValues: PropTypes.object,
  onCreate: PropTypes.func.isRequired,
  onUpdate: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};
