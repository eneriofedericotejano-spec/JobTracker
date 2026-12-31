import '../design/Button.css';


export default function Button({ children, ref, variant = 'primary', ...props  }) {
  return (
    <button className={`btn btn-${variant}`} {...props} ref={ref}>
      {children}
    </button>
  );
}