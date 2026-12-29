import Button from './Button.jsx';
import '../design/Modal.css';

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  closeLabel = 'Close',
  variant = 'form',
  showClose = true,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <section className={`modal-box modal-${variant}`}>
        <h2>{title}</h2>
        {children}
        {showClose && (
          <Button variant="cancel" onClick={onClose}>
            {closeLabel}
          </Button>
        )}
      </section>
    </div>
  );
}