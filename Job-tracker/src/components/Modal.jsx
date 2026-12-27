import Button from './Button.jsx';

export default function Modal({isOpen, onClose, title, children}) {

    if (!isOpen) return null;

    return (
        <section>
            <h2>{title}</h2>
            <Button onClick={onClose}>Close</Button>
            {children}
        </section>
    );
}