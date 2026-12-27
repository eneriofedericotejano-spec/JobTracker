import FormField from '../../components/FormField.jsx';
import Button from '../../components/Button.jsx';
import { useState } from 'react';
import { useJobDispatch } from '../../hooks/jobHooks.js';

export default function JobForm({ onClose }) {   // onClose: galing sa JobPage
  // ang "intake slip": laman ng tina-type
  const [form, setForm] = useState({
    customerName: '',
    contact: '',
    address: '',
    gadget: '',
    issue: '',
  });

  // tagaabot ng slip sa jobReducer
  const dispatch = useJobDispatch();

  // true kung may kahit isang blangko
  const disabled = Object.values(form).some((value) => value === '');

  function handleAdd(e) {
    e.preventDefault();          
    dispatch({                     
      type: 'added',               
      id: crypto.randomUUID(),      
      customerName: form.customerName,
      contact: form.contact,
      address: form.address,
      gadget: form.gadget,
      issue: form.issue,
    });                             
    onClose();                       
  }

  return (
    <form onSubmit={handleAdd}>
      <FormField
        id="input-customerName"
        label="Customer Name"
        type="text"
        placeholder="Pangalan ng customer"
        value={form.customerName}
        onChange={(e) => setForm({ ...form, customerName: e.target.value })}
      />
      <FormField
        id="input-contact"
        label="Contact"
        type="text"
        placeholder="Number o email"
        value={form.contact}
        onChange={(e) => setForm({ ...form, contact: e.target.value })}
      />
      <FormField
        id="input-address"
        label="Address"
        type="text"
        placeholder="Address ng customer"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />
      <FormField
        id="input-gadget"
        label="Gadget"
        type="text"
        placeholder="Anong gadget?"
        value={form.gadget}
        onChange={(e) => setForm({ ...form, gadget: e.target.value })}
      />
      <FormField
        id="input-issue"
        label="Issue"
        type="text"
        placeholder="Anong sira?"
        value={form.issue}
        onChange={(e) => setForm({ ...form, issue: e.target.value })}
      />

      <Button disabled={disabled}>Save</Button>
    </form>
  );
}