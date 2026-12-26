export default function FormField({type, label, placeholder, value, onChange, id}) {

    return (
        <div className="input-wrapper">
        <label htmlFor={id}>{label}</label>
        <input type={type}  placeholder={placeholder} value={value} onChange={onChange} id={id}/>
        </div>
    );
}