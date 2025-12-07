import PropTypes from 'prop-types';

export default function FlashMessage({ flash, error, onClose }) {
  if (!flash && !error) return null;
  return (
    <div className={`flash ${error ? 'error' : 'success'}`} role="alert">
      <span>{error || flash}</span>
      <button type="button" aria-label="Cerrar mensaje" onClick={onClose}>×</button>
    </div>
  );
}

FlashMessage.propTypes = {
  flash: PropTypes.string,
  error: PropTypes.string,
  onClose: PropTypes.func.isRequired,
};
