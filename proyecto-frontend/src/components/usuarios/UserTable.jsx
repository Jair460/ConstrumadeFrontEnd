import PropTypes from 'prop-types';

export default function UserTable({ usuarios, onEdit }) {
  return (
    <div className="user-table">
      <div className="header">
        <div>CC</div>
        <div>Nombre</div>
        <div>Perfil</div>
        <div>Acciones</div>
      </div>
      {usuarios.map((u) => (
        <div className="row" key={u.id}>
          <div>{u.id}</div>
          <div>{u.usuario}</div>
          <div>{u.rol}</div>
          <div><button onClick={() => onEdit(u.id)}>Editar</button></div>
        </div>
      ))}
    </div>
  );
}

UserTable.propTypes = {
  usuarios: PropTypes.array.isRequired,
  onEdit: PropTypes.func.isRequired,
};