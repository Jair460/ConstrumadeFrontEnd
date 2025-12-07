import PropTypes from 'prop-types';

export default function SalesTable({ ventas }) {
  return (
    <div className="sales-table">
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
  );
}

SalesTable.propTypes = {
  ventas: PropTypes.array.isRequired,
};
