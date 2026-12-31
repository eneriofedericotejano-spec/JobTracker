import { useState } from 'react';
import { useJobDispatch } from '../../hooks/jobHooks.js';
import Button from '../../components/Button.jsx';
import Modal from '../../components/Modal.jsx';
import '../../design/Jobrow.css';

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
      <td title={job.id}><span className="table-text">{job.id.slice(0, 8)}</span></td>
      <td title={job.customerName}><span className="table-text">{job.customerName}</span></td>
      <td title={job.contact}><span className="table-text">{job.contact}</span></td>
      <td title={job.address}><span className="table-text">{job.address}</span></td>
      <td title={job.gadget}><span className="table-text">{job.gadget}</span></td>
      <td title={job.issue}><span className="table-text">{job.issue}</span></td>
      <td>
        <select
          className={job.status}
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
        <Button variant="delete" onClick={() => setIsConfirmOpen(true)}>Delete</Button>

        <Modal isOpen={isConfirmOpen} onClose={closeModal} title="Delete job?" showClose={false}>
          <p>Are you sure to delete the job of {job.customerName}?</p>
          <div className="modal-actions">
            <Button type="button" variant="cancel" onClick={closeModal}>
              Cancel
            </Button>
            <Button onClick={handleRemove}>Confirm</Button>
          </div>
        </Modal>
      </td>
    </tr>
  );
}
