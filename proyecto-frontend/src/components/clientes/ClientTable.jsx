import PropTypes from 'prop-types';

export default function ClientTable({ clientes, onEdit }) {
  return (
    <div className="client-table">
      <div className="header">
        <div>Documento</div>
        <div>Nombre</div>
        <div>Correo</div>
        <div>Teléfono</div>
        <div>Acciones</div>
      </div>
      {clientes.map((c) => (
        <div className="row" key={c.documento}>
          <div>{c.documento}</div>
          <div>{c.nombre}</div>
          <div>{c.correo}</div>
          <div>{c.telefono}</div>
          <div><button onClick={() => onEdit(c.documento)}>Editar</button></div>
        </div>
      ))}
    </div>
  );
}

ClientTable.propTypes = {
  clientes: PropTypes.array.isRequired,
  onEdit: PropTypes.func.isRequired,
};
