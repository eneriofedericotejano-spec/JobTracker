import JobRow from './JobRow.jsx';
import '../../design/Jobtable.css';
import { useJob } from '../../hooks/jobHooks.js';

export default function JobTable() {
  const jobs = useJob();

  return (
    <section>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Customer Name</th>
              <th>Contact</th>
              <th>Address</th>
              <th>Gadget</th>
              <th>Issue</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {jobs.length === 0 ? (
              <tr>
                <td className="empty-message" colSpan={8}>
                  No Item!
                </td>
              </tr>
            ) : (
              jobs.map((job) => <JobRow key={job.id} job={job} />)
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
