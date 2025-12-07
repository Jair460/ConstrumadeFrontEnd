import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

export default function UserForm({ initialValues, onCreate, onUpdate, onCancel }) {
  const [id, setId] = useState('');
  const [usuario, setUsuario] = useState('');
  const [rol, setRol] = useState('');

  useEffect(() => {
    if (initialValues) {
      setId(initialValues.id);
      setUsuario(initialValues.usuario);
      setRol(initialValues.rol);
    } else {
      setId(''); setUsuario(''); setRol('');
    }
  }, [initialValues]);

  const isEditing = Boolean(initialValues);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!id || !usuario || !rol) return;
    const payload = { id, usuario, rol };
    if (isEditing) onUpdate(payload);
    else onCreate(payload);
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <label>ID</label>
      <input type="text" value={id} onChange={(e) => setId(e.target.value)} required readOnly={isEditing} />

      <label>Usuario</label>
      <input type="text" value={usuario} onChange={(e) => setUsuario(e.target.value)} required />

      <label>Perfil</label>
      <select value={rol} onChange={(e) => setRol(e.target.value)} required>
        <option value="">Seleccione</option>
        <option value="Administrador">Administrador</option>
        <option value="Operador">Operador</option>
        <option value="Consulta">Consulta</option>
      </select>

      <div className="form-actions">
        <button type="submit">{isEditing ? 'Actualizar' : 'Guardar'}</button>
        <button type="button" onClick={() => alert('Regresando...')}>Regresar</button>
        <button type="button" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}

UserForm.propTypes = {
  initialValues: PropTypes.object,
  onCreate: PropTypes.func.isRequired,
  onUpdate: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};
