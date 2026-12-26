import Modal from '../../components/Modal.jsx';
import JobTable from './JobTable.jsx';
import Button from '../../components/Button.jsx';
import JobForm from './JobForm.jsx';
import { useState } from 'react';

export default function JobPage() {
  const [isOpen, setIsOpen] = useState(false);

  function addButton() {
    setIsOpen(true);
  }

  function isClose() {
    setIsOpen(false);
  }

  return (
    <section className="jobpage-section">
      <h1>Jobs</h1>
      <JobTable />
      <Button onClick={addButton}> Add Job</Button>
      <Modal isOpen={isOpen} onClose={isClose} title="Add Job"><JobForm/></Modal>
    </section>
  );
}
