import { useState } from 'react';
import { useJobDispatch } from '../../hooks/jobHooks.js';
import Button from '../../components/Button.jsx';
import Modal from '../../components/Modal.jsx';

export default function JobRow({ job }) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const dispatch = useJobDispatch();

  function handleRemove() {
    dispatch({ type: 'removed', id: job.id });
  }

  function closeModal() {
    setIsConfirmOpen(false);
  }

  return (
    <tr>
      <td>{job.id.slice(0,8)}</td>
      <td>{job.customerName}</td>
      <td>{job.contact}</td>
      <td>{job.address}</td>
      <td>{job.gadget}</td>
      <td>{job.issue}</td>
      <td>
        <select
          value={job.status}
          onChange={(e) =>
            dispatch({
              type: 'status_changed',
              id: job.id,
              status: e.target.value,
            })
          }>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </td>
      <td>
        <Button onClick={() => setIsConfirmOpen(true)}>Delete</Button>

        <Modal isOpen={isConfirmOpen} onClose={closeModal} title="Delete job?" closeLabel="Cancel">
          <p>Sigurado ka bang buburahin ang job ni {job.customerName}?</p>
          <Button onClick={handleRemove}>Confirm</Button>
        </Modal>
      </td>
    </tr>
  );
}
