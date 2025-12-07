import PropTypes from 'prop-types';

export default function InventoryTable({ productos, onEdit }) {
  return (
    <div className="inventory-table">
      <div className="header">
        <div>Código</div>
        <div>Nombre</div>
        <div>Cantidad</div>
        <div>Precio</div>
        <div>Fecha</div>
        <div>Acciones</div>
      </div>
      {productos.map((p) => (
        <div className="row" key={p.codigo}>
          <div>{p.codigo}</div>
          <div>{p.nombre}</div>
          <div>{p.cantidad}</div>
          <div>${p.precio.toLocaleString()}</div>
          <div>{p.fecha}</div>
          <div><button onClick={() => onEdit(p.codigo)}>Editar</button></div>
        </div>
      ))}
    </div>
  );
}

InventoryTable.propTypes = {
  productos: PropTypes.array.isRequired,
  onEdit: PropTypes.func.isRequired,
};
