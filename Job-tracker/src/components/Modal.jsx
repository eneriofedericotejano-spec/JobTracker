import Button from './Button.jsx';

export default function Modal({ isOpen, onClose, title, children, closeLabel = 'Close' }) {
  if (!isOpen) return null;

  return (
    <section>
      <h2>{title}</h2>
      {children}
      <Button onClick={onClose}>{closeLabel}</Button>
    </section>
  );
}