import Modal from '../../components/Modal.jsx';
import JobTable from './JobTable.jsx';
import Button from '../../components/Button.jsx';
import '../../design/Jobpage.css';
import JobForm from './JobForm.jsx';
import { useState } from 'react';

export default function JobPage() {
  const [isOpen, setIsOpen] = useState(false);

  function addButton() {
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
  }

  return (
    <main className="jobpage-shell">
      <section className="jobpage-section">
        <div className="header-container">
          <h1>Jobs</h1>
          <Button onClick={addButton}>
            + Add Job
          </Button>
        </div>
        <JobTable />
        <Modal isOpen={isOpen} onClose={closeModal} title="Add Job" showClose={false}>
          <JobForm onClose={closeModal} />
        </Modal>
      </section>
    </main>
  );
}
